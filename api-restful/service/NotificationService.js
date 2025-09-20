const { v4: uuidv4 } = require("uuid");
const NotificationRepository = require("../repositories/NotificationRepository");

class NotificationService {
  constructor() {
    this.repo = new NotificationRepository();
  }

  create(type, message, ticketId) {
    const notification = {
      id: uuidv4(),
      type,
      message,
      status: "pending",
      ticketId
    };
    return this.repo.save(notification);
  }

  list() {
    return this.repo.findAll();
  }

  getByTicketId(ticketId) {
    const allNotifications = this.repo.findAll();
    return allNotifications.filter(notification => notification.ticketId === ticketId);
  }
}
module.exports = NotificationService;