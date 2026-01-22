import {
  Container,
  Typography,
  List,
  ListItem,
  ListItemText,
  Button,
  Divider,
} from "@mui/material";
import axiosClient from "../api/axiosClient";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

const CheckoutPage = () => {
  const { cartItems, removeFromCart, clearCart, totalAmount, triggerOrderRefresh } = useCart();
  const navigate = useNavigate();

  const handleCheckout = async () => {
    try {
      const orderItems = cartItems.map((item) => ({
        productId: item.id,
        quantity: item.quantity,
      }));

      await axiosClient.post("/orders", orderItems);

      clearCart();
      triggerOrderRefresh(); // Notify OrderHistoryPage to refresh
      alert("✅ Order placed successfully!");
      navigate("/orders");
    } catch (err) {
      console.error(err);
      alert("❌ Checkout failed (stock or auth issue)");
    }
  };

  if (cartItems.length === 0) {
    return (
      <Container sx={{ mt: 4 }}>
        <Typography variant="h5">Your cart is empty</Typography>
      </Container>
    );
  }

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        Checkout
      </Typography>

      <List>
        {cartItems.map((item) => (
          <ListItem
            key={item.id}
            secondaryAction={
              <Button
                color="error"
                onClick={() => removeFromCart(item.id)}
              >
                Remove
              </Button>
            }
          >
            <ListItemText
              primary={`${item.name} x ${item.quantity}`}
              secondary={`R ${(
                item.price * item.quantity
              ).toFixed(2)}`}
            />
          </ListItem>
        ))}
      </List>

      <Divider sx={{ my: 2 }} />

      <Typography variant="h6">
        Total: R {totalAmount.toFixed(2)}
      </Typography>

      <Button
        variant="contained"
        sx={{ mt: 2 }}
        onClick={handleCheckout}
      >
        Place Order
      </Button>
    </Container>
  );
};

export default CheckoutPage;
