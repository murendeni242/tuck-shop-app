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
  Badge,
  Paper,
  TextField,
  Pagination,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { logout, getUserRole } from "../utils/auth";
import { useCart } from "../context/CartContext";

const ProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");

  const [page, setPage] = useState(1);
  const itemsPerPage = 8; // adjust per page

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
  const { addToCart, cartItems } = useCart();

  // Filter products by category & search
  const filteredProducts = products
    .filter((p) => (category === "All" ? true : p.categoryName === category))
    .filter(
      (p) =>
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.categoryName.toLowerCase().includes(search.toLowerCase())
    );

  // Pagination logic
  const pageCount = Math.ceil(filteredProducts.length / itemsPerPage);
  const paginatedProducts = filteredProducts.slice(
    (page - 1) * itemsPerPage,
    page * itemsPerPage
  );

  const showNotification = (message, severity) => {
    setNotification({ open: true, message, severity });
  };

  const loadProducts = async () => {
    setLoading(true);
    try {
      const res = await axiosClient.get("/products");
      setProducts(res.data ?? []);
    } catch {
      showNotification("Failed to load products", "error");
    } finally {
      setLoading(false);
    }
  };

  const loadCategories = async () => {
    try {
      const res = await axiosClient.get("/categories");
      setCategories(res.data ?? []);
    } catch {
      showNotification("Failed to load categories", "error");
    }
  };

  useEffect(() => {
    loadCategories();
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
    <Container maxWidth="lg" sx={{ mt: 5, mb: 5 }}>
      {/* Top bar */}
      <Paper sx={{ p: 3, mb: 4 }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 2,
          }}
        >
          <Typography variant="h4" fontWeight={600}>
            Products
          </Typography>

          <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
            {/* Category Filter */}
            <Select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              size="small"
              sx={{ minWidth: 180 }}
            >
              <MenuItem value="All">All Categories</MenuItem>
              {categories.map((cat) => (
                <MenuItem key={cat.id} value={cat.name}>
                  {cat.name}
                </MenuItem>
              ))}
            </Select>

            {/* Search Bar */}
            <TextField
              size="small"
              placeholder="Search by name or category"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            {/* Customer: View Cart */}
            {role === "Customer" && (
              <Badge badgeContent={cartItems.length} color="primary">
                <Button onClick={() => navigate("/checkout")}>
                  View Cart
                </Button>
              </Badge>
            )}

            {/* Admin: Add Product */}
            {role === "Admin" && (
              <Button variant="contained" onClick={handleCreate}>
                Add Product
              </Button>
            )}

            {/* Logout */}
            <Button variant="outlined" color="error" onClick={handleLogout}>
              Logout
            </Button>
          </Box>
        </Box>
      </Paper>

      {/* Product Table */}
      <Paper sx={{ p: 3 }}>
        {loading ? (
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              minHeight: 300,
            }}
          >
            <CircularProgress />
          </Box>
        ) : (
          <>
            <ProductTable
              products={paginatedProducts}
              onAddToCart={role === "Customer" ? addToCart : undefined}
              onEdit={role === "Admin" ? handleEdit : undefined}
              onDelete={role === "Admin" ? handleDeleteClick : undefined}
              role={role}
            />

            {/* Pagination */}
            {pageCount > 1 && (
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  mt: 2,
                }}
              >
                <Pagination
                  count={pageCount}
                  page={page}
                  onChange={(e, value) => setPage(value)}
                  color="primary"
                />
              </Box>
            )}
          </>
        )}
      </Paper>

      {/* 🔐 ADMIN ONLY COMPONENTS */}
      {role === "Admin" && (
        <>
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
        </>
      )}

      {/* Notifications */}
      <Notification
        open={notification.open}
        message={notification.message}
        severity={notification.severity}
        onClose={() =>
          setNotification((prev) => ({ ...prev, open: false }))
        }
      />
    </Container>
  );
};

export default ProductsPage;
