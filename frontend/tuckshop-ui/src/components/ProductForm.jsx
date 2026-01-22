import { useEffect, useState } from "react";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
  Stack
} from "@mui/material";

const emptyProduct = {
  id: 0,
  name: "",
  description: "",
  price: "",
  stockQuantity: "",
  categoryId: ""
};

const ProductForm = ({ open, onClose, onSubmit, product }) => {
  const [form, setForm] = useState(emptyProduct);

  useEffect(() => {
    if (product) setForm(product);
  }, [product]);

  const handleChange = e => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = () => {
    if (!form.name || !form.price || !form.stockQuantity || !form.categoryId) {
      alert("Please fill all required fields");
      return;
    }
    onSubmit(form);
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth>
      <DialogTitle>
        {form.id ? "Edit Product" : "Add Product"}
      </DialogTitle>

      <DialogContent>
        <Stack spacing={2} mt={1}>
          <TextField
            label="Name"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
          />

          <TextField
            label="Description"
            name="description"
            value={form.description}
            onChange={handleChange}
          />

          <TextField
            label="Price"
            name="price"
            type="number"
            value={form.price}
            onChange={handleChange}
            required
          />

          <TextField
            label="Stock Quantity"
            name="stockQuantity"
            type="number"
            value={form.stockQuantity}
            onChange={handleChange}
            required
          />

          <TextField
            label="Category ID"
            name="categoryId"
            type="number"
            value={form.categoryId}
            onChange={handleChange}
            required
          />
        </Stack>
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
