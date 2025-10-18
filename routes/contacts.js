// routes/contacts.js
const express = require('express');
const router = express.Router();
const Contact = require('../models/Contact');

/**
 * GET /contacts
 * - List all contacts
 * - Supports optional filter by last name using query: /contacts?lastName=Smith
 *   (Matches the requirement to filter by Last Name; safer than path overlap with /contacts/:_id)
 */
router.get('/', async (req, res) => {
  try {
    const { lastName } = req.query;
    const filter = lastName ? { lastName } : {};
    const contacts = await Contact.find(filter).sort({ lastName: 1, firstName: 1 });
    res.json(contacts);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch contacts', error: err.message });
  }
});

/**
 * POST /contacts
 * - Create a new contact
 * - Body: JSON with contact fields
 */
router.post('/', async (req, res) => {
  try {
    const contact = new Contact(req.body);
    const saved = await contact.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: 'Failed to create contact', error: err.message });
  }
});

/**
 * PUT /contacts/:_id
 * - Update an existing contact by _id
 * - Body: JSON with updated fields
 */
router.put('/:_id', async (req, res) => {
  try {
    const { _id } = req.params;
    const updated = await Contact.findByIdAndUpdate(_id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!updated) return res.status(404).json({ message: 'Contact not found' });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: 'Failed to update contact', error: err.message });
  }
});

/**
 * DELETE /contacts/:_id
 * - Delete a contact by _id
 */
router.delete('/:_id', async (req, res) => {
  try {
    const { _id } = req.params;
    const deleted = await Contact.findByIdAndDelete(_id);
    if (!deleted) return res.status(404).json({ message: 'Contact not found' });
    res.json({ message: 'Contact deleted', _id });
  } catch (err) {
    res.status(400).json({ message: 'Failed to delete contact', error: err.message });
  }
});

module.exports = router;
