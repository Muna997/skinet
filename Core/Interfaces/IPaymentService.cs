using System;
using Core.Entities;

namespace Core.Interfaces;

public interface IPaymentService
{
    Task<ShoppingCart?> CreateOrUpdatePaymentIntent(string cartId);
    Task<string> RefundPayment(string paymentIntentId);
    // Asks Stripe directly: status ("succeeded", ...) and amount in cents
    Task<(string Status, long Amount)> GetPaymentIntentStatus(string paymentIntentId);
}
