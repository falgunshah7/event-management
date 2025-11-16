import Event from "../models/event.model.js";

export const createEvent = async (eventData) => {
  return await Event.create(eventData);
};

export const getEventById = async (eventId) => {
  return await Event.findById(eventId);
};

export const updateEventStatus = async (eventId, status) => {
  return await Event.findByIdAndUpdate(eventId, { status }, { new: true });
};

export const getEventsByOrganizer = async (organizerId) => {
  return await Event.find({ organizer: organizerId });
};

export const listEvents = async () => await Event.find({ status: "published" });

export const getEventDetails = async (id) => await Event.findById(id);
