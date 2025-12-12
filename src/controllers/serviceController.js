const { Service } = require('../models');

exports.getServices = async (req, res) => {
  const services = await Service.findAll();
  res.json(services);
};

exports.createService = async (req, res) => {
  const { name, category, basePrice, description } = req.body;
  const service = await Service.create({ name, category, basePrice, description });
  res.status(201).json(service);
};
