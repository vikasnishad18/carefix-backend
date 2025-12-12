const { ServiceRequest, Service } = require('../models');

exports.createRequest = async (req, res) => {
  try {
    const { serviceId, type, scheduledAt, address, notes } = req.body;
    const service = await Service.findByPk(serviceId);
    if (!service) return res.status(404).json({ message: 'Service not found' });

    const basePrice = service.basePrice || 0;
    const taxes = +(basePrice * 0.18).toFixed(2);
    const total = +(basePrice + taxes).toFixed(2);

    const reqObj = await ServiceRequest.create({
      userId: req.user.id,
      serviceId,
      type: type || 'ONE_TIME',
      scheduledAt,
      address,
      notes,
      pricing: { basePrice, taxes, total }
    });

    res.status(201).json(reqObj);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getMyRequests = async (req, res) => {
  const requests = await ServiceRequest.findAll({
    where: { userId: req.user.id },
    include: [{ model: Service }]
  });
  res.json(requests);
};
