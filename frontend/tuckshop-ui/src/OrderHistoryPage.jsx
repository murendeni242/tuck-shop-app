import { useEffect, useState } from "react";
import axiosClient from "../api/axiosClient";
import {
  Container,
  Typography,
  Paper,
  List,
  ListItem,
  ListItemText,
  Box,
  Divider,
  Avatar,
  Grid,
  Button,
} from "@mui/material";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

const OrderHistoryPage = () => {
  const [orders, setOrders] = useState([]);
  const [page, setPage] = useState(1);
  const itemsPerPage = 3; // Show 3 orders per page
  const { orderPlaced } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await axiosClient.get("/orders/my");
        setOrders(res.data ?? []);
      } catch (err) {
        console.error("Failed to fetch orders:", err);
      }
    };

    fetchOrders();
  }, [orderPlaced]);

  const totalPages = Math.ceil(orders.length / itemsPerPage);
  const paginatedOrders = orders.slice(
    (page - 1) * itemsPerPage,
    page * itemsPerPage
  );

  return (
    <Container maxWidth="md" sx={{ mt: 5, mb: 5 }}>
      <Box sx={{ display: "flex", justifyContent: "space-between", mb: 3 }}>
        <Typography variant="h4" fontWeight={600}>
          My Orders
        </Typography>
        <Button variant="outlined" onClick={() => navigate(-1)}>
          Back
        </Button>
      </Box>

      {orders.length === 0 && <Typography>No orders found.</Typography>}

      {paginatedOrders.map((order) => (
        <Paper
          key={order.id}
          sx={{ p: 3, mb: 3, borderRadius: 2, backgroundColor: "#f9f9f9" }}
          elevation={1}
        >
          <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
            <Typography variant="h6" fontWeight={600}>
              Order #{order.id}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {new Date(order.orderDate).toLocaleString()}
            </Typography>
          </Box>

          <Divider sx={{ mb: 2 }} />

          <List>
            {order.items.map((item) => (
              <ListItem key={item.id} sx={{ px: 0, py: 1 }}>
                <Grid container alignItems="center" spacing={2}>
                  {item.imageUrl && (
                    <Grid item>
                      <Avatar
                        variant="square"
                        src={item.imageUrl}
                        alt={item.productName}
                        sx={{ width: 56, height: 56 }}
                      />
                    </Grid>
                  )}
                  <Grid item xs>
                    <ListItemText
                      primary={`${item.productName} x ${item.quantity}`}
                      secondary={`Price: R ${item.price.toFixed(
                        2
                      )} | Subtotal: R ${(item.price * item.quantity).toFixed(
                        2
                      )}`}
                      primaryTypographyProps={{ fontWeight: 500 }}
                    />
                  </Grid>
                </Grid>
              </ListItem>
            ))}
          </List>

          <Divider sx={{ mt: 2, mb: 1 }} />

          <Typography
            variant="subtitle1"
            sx={{ fontWeight: 600, textAlign: "right" }}
          >
            Total: R {order.totalAmount.toFixed(2)}
          </Typography>
        </Paper>
      ))}

      {orders.length > itemsPerPage && (
        <Box sx={{ display: "flex", justifyContent: "center", mt: 2, gap: 1 }}>
          <Button
            variant="outlined"
            disabled={page === 1}
            onClick={() => setPage((p) => p - 1)}
          >
            Previous
          </Button>
          <Typography sx={{ mt: 1 }}>
            {page} / {totalPages}
          </Typography>
          <Button
            variant="outlined"
            disabled={page === totalPages}
            onClick={() => setPage((p) => p + 1)}
          >
            Next
          </Button>
        </Box>
      )}
    </Container>
  );
};

export default OrderHistoryPage;
