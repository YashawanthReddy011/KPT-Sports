const GroupResult = require('../models/groupResult.model');

// Get all group results
const getGroupResults = async (req, res) => {
  try {
    const groupResults = await GroupResult.find().sort({ year: -1 });
    res.json(groupResults);
  } catch (error) {
    console.error('Error fetching group results:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Create group result
const createGroupResult = async (req, res) => {
  try {
    const { teamName, event, year, members, medal, imageUrl } = req.body;
    
    const groupResult = new GroupResult({
      teamName,
      event,
      year,
      members,
      medal,
      imageUrl
    });
    
    await groupResult.save();
    res.status(201).json(groupResult);
  } catch (error) {
    console.error('Error creating group result:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Update group result
const updateGroupResult = async (req, res) => {
  try {
    const { id } = req.params;
    const { teamName, event, year, members, medal, imageUrl } = req.body;
    
    const groupResult = await GroupResult.findByIdAndUpdate(
      id,
      { teamName, event, year, members, medal, imageUrl },
      { new: true, runValidators: true }
    );
    
    if (!groupResult) {
      return res.status(404).json({ message: 'Group result not found' });
    }
    
    res.json(groupResult);
  } catch (error) {
    console.error('Error updating group result:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Delete group result
const deleteGroupResult = async (req, res) => {
  try {
    const { id } = req.params;
    
    const groupResult = await GroupResult.findByIdAndDelete(id);
    
    if (!groupResult) {
      return res.status(404).json({ message: 'Group result not found' });
    }
    
    res.json({ message: 'Group result deleted successfully' });
  } catch (error) {
    console.error('Error deleting group result:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  getGroupResults,
  createGroupResult,
  updateGroupResult,
  deleteGroupResult
};
