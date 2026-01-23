import { useEffect, useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Select,
  MenuItem,
  Box,
  InputLabel,
  FormControl,
} from "@mui/material";
import axiosClient from "../api/axiosClient";

const ProductForm = ({ open, onClose, onSubmit, product }) => {
  const [form, setForm] = useState({
    name: "",
    price: "",
    stockQuantity: "",
    categoryId: "",
  });

  const [categories, setCategories] = useState([]);

  /* Load categories for dropdown */
  useEffect(() => {
    const loadCategories = async () => {
      try {
        const res = await axiosClient.get("/categories");
        setCategories(res.data ?? []);
      } catch (err) {
        console.error("Failed to load categories", err);
      }
    };

    loadCategories();
  }, []);

  /* Populate form when editing */
  useEffect(() => {
    if (product) {
      setForm({
        name: product.name,
        price: product.price,
        stockQuantity: product.stockQuantity,
        categoryId: product.categoryId,
      });
    } else {
      setForm({
        name: "",
        price: "",
        stockQuantity: "",
        categoryId: "",
      });
    }
  }, [product]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = () => {
    onSubmit({
      ...product,
      ...form,
      price: Number(form.price),
      stockQuantity: Number(form.stockQuantity),
      categoryId: Number(form.categoryId),
    });
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>
        {product ? "Edit Product" : "Add Product"}
      </DialogTitle>

      <DialogContent>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 1 }}>
          <TextField
            label="Product Name"
            name="name"
            value={form.name}
            onChange={handleChange}
            fullWidth
          />

          <TextField
            label="Price (R)"
            name="price"
            type="number"
            value={form.price}
            onChange={handleChange}
            fullWidth
          />

          <TextField
            label="Stock Quantity"
            name="stockQuantity"
            type="number"
            value={form.stockQuantity}
            onChange={handleChange}
            fullWidth
          />

          {/* ✅ CATEGORY DROPDOWN */}
          <FormControl fullWidth>
            <InputLabel>Category</InputLabel>
            <Select
              name="categoryId"
              value={form.categoryId}
              label="Category"
              onChange={handleChange}
            >
              {categories.map((cat) => (
                <MenuItem key={cat.id} value={cat.id}>
                  {cat.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button variant="contained" onClick={handleSubmit}>
          Save
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ProductForm;
