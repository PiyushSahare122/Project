import User from '../Models/userModel.js';
import jwt from 'jsonwebtoken';
import { uploadImage } from '../utils/Cloudinary.js';
import fs from 'fs';
import dotenv from 'dotenv';

dotenv.config();

export const registerUser = async (req, res) => {
  const { name, email, phone, password, businessName } = req.body;
  const file = req.file;
  try {
    const userExists = await User.findOne({ $or: [{ email }, { phone }] });
    if (userExists) {
      return res.status(400).json({ message: 'User already exists' });
    }
    let profilePicture = '';
    if (file) {
      profilePicture = await uploadImage(file.path);
      fs.unlinkSync(file.path);
    }
    const user = await User.create({
      name,
      email,
      phone,
      password,
      businessName,
      profilePicture,
    });
    if (user) {
      const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '30d' });
      res.status(201).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        businessName: user.businessName,
        profilePicture: user.profilePicture,
        token,
      });
    } else {
      res.status(400).json({ message: 'Invalid user data' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const loginUser = async (req, res) => {
  const { emailOrPhone, password } = req.body;
  try {
    const user = await User.findOne({
      $or: [{ email: emailOrPhone }, { phone: emailOrPhone }],
    });
    if (user && (await user.matchPassword(password))) {
      const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '30d' });
      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        businessName: user.businessName,
        profilePicture: user.profilePicture,
        token,
      });
    } else {
      res.status(401).json({ message: 'Invalid email/phone or password' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    if (user) {
      res.json(user);
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateUserProfile = async (req, res) => {
  const user = await User.findById(req.user.id);
  if (user) {
    user.name = req.body.name || user.name;
    user.email = req.body.email || user.email;
    user.phone = req.body.phone || user.phone;
    user.businessName = req.body.businessName || user.businessName;
    if (req.body.password) {
      user.password = req.body.password;
    }
    if (req.file) {
      const profilePicture = await uploadImage(req.file.path);
      fs.unlinkSync(req.file.path);
      user.profilePicture = profilePicture;
    }
    const updatedUser = await user.save();
    res.json({
      _id: updatedUser._id,
      name: updatedUser.name,
      email: updatedUser.email,
      phone: updatedUser.phone,
      businessName: updatedUser.businessName,
      profilePicture: updatedUser.profilePicture,
    });
  } else {
    res.status(404).json({ message: 'User not found' });
  }
};

export const logoutUser = async (req, res) => {
  try {
    res.status(200).json({ message: 'Logged out successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};