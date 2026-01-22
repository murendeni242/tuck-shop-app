import { useEffect, useState } from "react";
import axiosClient from "../api/axiosClient";
import {
  Container,
  Typography,
  List,
  ListItem,
  ListItemText,
  Divider,
} from "@mui/material";
import { useCart } from "../context/CartContext";

const OrderHistoryPage = () => {
  const [orders, setOrders] = useState([]);
  const { orderPlaced } = useCart(); // Listen for order placement

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await axiosClient.get("/orders/my");
        setOrders(res.data);
      } catch (err) {
        console.error("Failed to fetch orders:", err);
      }
    };

    fetchOrders();
  }, [orderPlaced]); // Re-fetch when an order is placed

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        My Orders
      </Typography>

      {orders.length === 0 && (
        <Typography>No orders found.</Typography>
      )}

      {orders.map((order) => (
        <div key={order.id}>
          <Typography variant="h6" sx={{ mt: 2 }}>
            Order #{order.id} – {new Date(order.orderDate).toLocaleString()}
          </Typography>

          <List>
            {order.items.map((item) => (
              <ListItem key={item.id}>
                <ListItemText
                  primary={`${item.productName} x ${item.quantity}`}
                  secondary={`R ${(item.price * item.quantity).toFixed(2)}`}
                />
              </ListItem>
            ))}
          </List>

          <Typography sx={{ mb: 2, fontWeight: "bold" }}>
            Total: R {order.totalAmount.toFixed(2)}
          </Typography>

          <Divider />
        </div>
      ))}
    </Container>
  );
};

export default OrderHistoryPage;
