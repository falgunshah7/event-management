import {
  createEvent,
  listEvents,
  getEventDetails,
} from "../services/event.service.js";

const createNewEvent = async (req, res) => {
  try {
    const eventData = req.body;
    const event = await createEvent(eventData);
    res
      .status(201)
      .json({ data: event, message: "Event created successfully!" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getEventList = async (req, res) => {
  try {
    const events = await listEvents();
    res.status(200).json({ data: events });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getEventDetailsById = async (req, res) => {
  try {
    const eventId = req.params.id;
    const event = await getEventDetails(eventId);
    res.status(200).json({ data: event });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export default { createNewEvent, getEventList, getEventDetailsById };
