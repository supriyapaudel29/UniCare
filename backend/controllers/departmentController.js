const Department = require('../models/Department');

// CREATE DEPARTMENT
const createDepartment = async (req, res) => {
  try {
    if (req.user?.accountType !== 'superadmin') {
      return res.status(403).json({
        message: 'Only Super Admin can create departments.'
      });
    }

    const { name } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({
        message: 'Please enter a department name.'
      });
    }

    const cleanName = name.trim();

    const slug = cleanName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '_')
      .replace(/^_+|_+$/g, '');

    if (!slug) {
      return res.status(400).json({
        message: 'Please enter a valid department name.'
      });
    }

    const existingDepartment = await Department.findOne({
      slug
    });

    if (existingDepartment) {
      return res.status(409).json({
        message: 'This department already exists.'
      });
    }

    const department = new Department({
      name: cleanName,
      slug,
      createdBy:
        req.user.id === 'superadmin' ? null : req.user.id
    });

    await department.save();

    return res.status(201).json({
      message: 'Department created successfully!',
      department
    });

  } catch (error) {
    console.error('Create Department error:', error);

    return res.status(500).json({
      message: 'Server error while creating department.'
    });
  }
};

// GET ALL DEPARTMENTS
const getDepartments = async (req, res) => {
  try {
    if (req.user?.accountType !== 'superadmin') {
      return res.status(403).json({
        message: 'Only Super Admin can view departments.'
      });
    }

    const departments = await Department.find()
      .select('name slug createdAt')
      .sort({ createdAt: 1 });

    return res.status(200).json({
      departments
    });

  } catch (error) {
    console.error('Get Departments error:', error);

    return res.status(500).json({
      message: 'Server error while fetching departments.'
    });
  }
};

module.exports = {
  createDepartment,
  getDepartments
};
