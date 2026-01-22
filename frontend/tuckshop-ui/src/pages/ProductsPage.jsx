import { useEffect, useState } from "react";
import axiosClient from "../api/axiosClient";
import ProductTable from "../components/ProductTable";
import ProductForm from "../components/ProductForm";
import DeleteConfirmDialog from "../components/DeleteConfirmDialog";
import Notification from "../components/Notification";
import {
  Container,
  Typography,
  Button,
  CircularProgress,
  Select,
  MenuItem,
  Box,
  Badge, // ✅ ADD THIS
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { logout, getUserRole } from "../utils/auth";
import { useCart } from "../context/CartContext";

const ProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  // 🔹 Category filter state
  const [category, setCategory] = useState("All");

  const [openForm, setOpenForm] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [productToDelete, setProductToDelete] = useState(null);
  const [notification, setNotification] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const navigate = useNavigate();
  const role = getUserRole();

  // ✅ GET cartItems ALSO
  const { addToCart, cartItems } = useCart();

  // 🔹 Filtered products logic
  const filteredProducts =
    category === "All"
      ? products
      : products.filter((p) => p.category === category);

  const showNotification = (message, severity) => {
    setNotification({ open: true, message, severity });
  };

  const loadProducts = async () => {
    setLoading(true);
    try {
      const res = await axiosClient.get("/products");
      setProducts(res.data);
    } catch {
      showNotification("Failed to load products", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const handleCreate = () => {
    setSelectedProduct(null);
    setOpenForm(true);
  };

  const handleEdit = (product) => {
    setSelectedProduct(product);
    setOpenForm(true);
  };

  const handleDeleteClick = (product) => {
    setProductToDelete(product);
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!productToDelete) return;

    try {
      await axiosClient.delete(`/products/${productToDelete.id}`);
      showNotification("Product deleted", "success");
      loadProducts();
    } catch {
      showNotification("Delete failed", "error");
    } finally {
      setDeleteDialogOpen(false);
      setProductToDelete(null);
    }
  };

  const handleSubmit = async (product) => {
    try {
      if (product.id) {
        await axiosClient.put(`/products/${product.id}`, product);
        showNotification("Product updated", "success");
      } else {
        await axiosClient.post("/products", product);
        showNotification("Product created", "success");
      }
      setOpenForm(false);
      loadProducts();
    } catch {
      showNotification("Save failed", "error");
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        Products
      </Typography>

      {/* 🔹 TOP ACTION BAR */}
      <Box sx={{ display: "flex", gap: 2, mb: 2 }}>
        {/* Category Filter */}
        <Select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          size="small"
        >
          <MenuItem value="All">All</MenuItem>
          <MenuItem value="Snacks">Snacks</MenuItem>
          <MenuItem value="Drinks">Drinks</MenuItem>
        </Select>

        {/* ✅ CUSTOMER: VIEW CART */}
        {role === "Customer" && (
          <Badge badgeContent={cartItems.length} color="primary">
            <Button
              variant="outlined"
              onClick={() => navigate("/checkout")}
            >
              View Cart
            </Button>
          </Badge>
        )}

        {/* ADMIN ONLY */}
        {role === "Admin" && (
          <Button variant="contained" onClick={handleCreate}>
            Add Product
          </Button>
        )}
      </Box>

      {loading ? (
        <CircularProgress />
      ) : (
        <ProductTable
          products={filteredProducts}
          onAddToCart={addToCart}
          onEdit={role === "Admin" ? handleEdit : undefined}
          onDelete={role === "Admin" ? handleDeleteClick : undefined}
        />
      )}

      <ProductForm
        open={openForm}
        onClose={() => setOpenForm(false)}
        onSubmit={handleSubmit}
        product={selectedProduct}
      />

      <DeleteConfirmDialog
        open={deleteDialogOpen}
        onClose={() => setDeleteDialogOpen(false)}
        onConfirm={handleDeleteConfirm}
        itemName={productToDelete?.name}
      />

      <Notification
        open={notification.open}
        message={notification.message}
        severity={notification.severity}
        onClose={() =>
          setNotification((prev) => ({ ...prev, open: false }))
        }
      />

      <Button
        sx={{ mt: 3 }}
        variant="outlined"
        color="error"
        onClick={handleLogout}
      >
        Logout
      </Button>
    </Container>
  );
};

export default ProductsPage;
