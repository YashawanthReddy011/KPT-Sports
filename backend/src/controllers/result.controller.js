const Result = require('../models/result.model');

exports.getResults = async (req, res) => {
  try {
    const results = await Result.find();
    res.json(results);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.createResult = async (req, res) => {
  const { name, event, year, medal, imageUrl } = req.body;
  try {
    const result = new Result({ name, event, year, medal, imageUrl });
    await result.save();
    res.status(201).json(result);
  } catch (error) {
    console.error('Create result error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.updateResult = async (req, res) => {
  const { id } = req.params;
  try {
    const result = await Result.findByIdAndUpdate(id, { name: req.body.name, event: req.body.event, year: req.body.year, medal: req.body.medal, imageUrl: req.body.imageUrl }, { new: true });
    if (!result) {
      return res.status(404).json({ message: 'Result not found' });
    }
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.deleteResult = async (req, res) => {
  const { id } = req.params;
  try {
    const result = await Result.findByIdAndDelete(id);
    if (!result) {
      return res.status(404).json({ message: 'Result not found' });
    }
    res.json({ message: 'Result deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};