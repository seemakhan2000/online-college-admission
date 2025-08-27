const Application = require('../models/application');

exports.submitApplication = async (req, res) => {
  try {
    const data = req.body;
    const file = req.file;
    const newApp = new Application({
      ...data,
      image: file ? file.filename : null,
      status: "Pending"
    });

    await newApp.save();

    res.status(201).json({ message: 'Application submitted', applicationId: newApp._id });
  } catch (error) {
    console.error('Submit Application Error:', error); 
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getAllApplications = async (req, res) => {
  const apps = await Application.find().sort({ createdAt: -1 });
  res.json(apps);
};

exports.getApplicationByCnic = async (req, res) => {
  const { cnic } = req.params;
  const app = await Application.findOne({ cnic });
  if (app) res.json(app);
  else res.status(404).json({ message: 'Application not found' });
};

exports.getApplicationsByStatus = async (req, res) => {
  const { status } = req.params;
  const apps = await Application.find({ status }).sort({ createdAt: -1 });
  res.json(apps);
};

exports.updateApplicationStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  try {
    const updated = await Application.findByIdAndUpdate(id, { status }, { new: true });
    if (!updated) return res.status(404).json({ message: 'Application not found' });
    res.json({ message: 'Status updated successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Error updating status' });
  }
};

exports.deleteApplication = async (req, res) => {
  try {
    const deleted = await Application.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Application not found' });
    res.json({ message: 'Application deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Error deleting application' });
  }
};
