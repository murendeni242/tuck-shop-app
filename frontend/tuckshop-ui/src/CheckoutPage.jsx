import {
  Container,
  Typography,
  List,
  ListItem,
  ListItemText,
  Button,
  Divider,
  Chip,
} from "@mui/material";
import axiosClient from "../api/axiosClient";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

const CheckoutPage = () => {
  const {
    cartItems,
    removeFromCart,
    clearCart,
    totalAmount,
    triggerOrderRefresh,
  } = useCart();

  const navigate = useNavigate();

  const hasStockIssue = cartItems.some(
    (item) => item.quantity > item.stockQuantity
  );

  const handleCheckout = async () => {
    try {
      const orderItems = cartItems.map((item) => ({
        productId: item.id,
        quantity: item.quantity,
      }));

      await axiosClient.post("/orders", orderItems);

      clearCart();
      triggerOrderRefresh();
      alert("✅ Order placed successfully!");
      navigate("/orders");
    } catch {
      alert("❌ Checkout failed due to stock issue");
    }
  };

  if (cartItems.length === 0) {
    return (
      <Container sx={{ mt: 4 }}>
        <Typography>Your cart is empty</Typography>
      </Container>
    );
  }

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        Checkout
      </Typography>

      <List>
        {cartItems.map((item) => {
          const stockError = item.quantity > item.stockQuantity;

          return (
            <ListItem key={item.id}>
              <ListItemText
                primary={`${item.name} x ${item.quantity}`}
                secondary={`R ${(item.price * item.quantity).toFixed(2)}`}
              />
              {stockError && (
                <Chip label="Stock issue" color="error" size="small" />
              )}
              <Button color="error" onClick={() => removeFromCart(item.id)}>
                Remove
              </Button>
            </ListItem>
          );
        })}
      </List>

      <Divider sx={{ my: 2 }} />

      <Typography variant="h6">
        Total: R {totalAmount.toFixed(2)}
      </Typography>

      <Button
        variant="contained"
        sx={{ mt: 2 }}
        disabled={hasStockIssue}
        onClick={handleCheckout}
      >
        Place Order
      </Button>

      {hasStockIssue && (
        <Typography color="error" sx={{ mt: 1 }}>
          Fix stock issues before checkout
        </Typography>
      )}
    </Container>
  );
};

export default CheckoutPage;
