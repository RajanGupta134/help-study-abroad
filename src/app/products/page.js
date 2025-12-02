"use client";

import { useEffect, useState, useCallback } from "react";
import {
    Container,
    Typography,
    Grid,
    Box,
    TextField,
    MenuItem,
    CircularProgress,
    Button,
    Card,
    CardMedia,
    CardContent,
    useTheme,
    useMediaQuery,
    InputAdornment,
    IconButton,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import { useProductsStore } from "@/store/productsStore";
import Link from "next/link";

const categories = [
    "smartphones",
    "laptops",
    "fragrances",
    "skincare",
    "groceries",
    "home-decoration",
];

export default function ProductsPage() {
    const {
        products,
        total,
        limit,
        skip,
        category,
        searchQuery,
        loading,
        error,
        fetchProducts,
        setSearchQuery,
        setCategory,
        setSkip,
    } = useProductsStore();

    const [searchVal, setSearchVal] = useState(searchQuery);

    const theme = useTheme();
    const isSmDown = useMediaQuery(theme.breakpoints.down("sm"));

    useEffect(() => {
        fetchProducts();
    }, [fetchProducts, skip, limit, category, searchQuery]);

    const handleSearchChange = useCallback((e) => {
        setSearchVal(e.target.value);
    }, []);

    const handleSearchSubmit = () => {
        setSearchQuery(searchVal);
    };

    const handleCategoryChange = (e) => {
        setCategory(e.target.value);
    };

    const totalPages = Math.ceil(total / limit);
    const currentPage = Math.floor(skip / limit) + 1;

    const handlePageChange = (newPage) => {
        setSkip((newPage - 1) * limit);
    };

    return (
        <Container maxWidth="lg" sx={{ mt: 4, pb: 6 }}>
            <Typography variant={isSmDown ? "h5" : "h4"} sx={{ mb: 3, fontWeight: 600 }}>
                Products List
            </Typography>


            <Box
                sx={{
                    display: "flex",
                    flexDirection: isSmDown ? "column" : "row",
                    gap: 2,
                    mb: 4,
                    alignItems: isSmDown ? "stretch" : "center",
                }}
            >
                <TextField
                    fullWidth
                    placeholder="Search products"
                    size={isSmDown ? "small" : "medium"}
                    value={searchVal}
                    onChange={handleSearchChange}
                    onKeyDown={(e) => e.key === "Enter" && handleSearchSubmit()}
                    sx={{
                        "& .MuiOutlinedInput-root": {
                            borderRadius: "10px",
                        },
                    }}
                    InputProps={{
                        endAdornment: (
                            <InputAdornment position="end">
                                <IconButton onClick={handleSearchSubmit}>
                                    <SearchIcon />
                                </IconButton>
                            </InputAdornment>
                        ),
                    }}
                />

                <TextField
                    select
                    label="Category"
                    value={category}
                    onChange={handleCategoryChange}
                    size={isSmDown ? "small" : "medium"}
                    sx={{
                        minWidth: 200,
                        maxWidth: 250,
                        "& .MuiOutlinedInput-root": {
                            borderRadius: "10px",
                        },
                    }}
                >
                    <MenuItem value="">All</MenuItem>
                    {categories.map((cat) => (
                        <MenuItem key={cat} value={cat}>
                            {cat.charAt(0).toUpperCase() + cat.slice(1)}
                        </MenuItem>
                    ))}
                </TextField>
            </Box>


            {loading ? (
                <Box sx={{ display: "flex", justifyContent: "center", mt: 6 }}>
                    <CircularProgress />
                </Box>
            ) : error ? (
                <Typography color="error" sx={{ mt: 4 }}>
                    {error}
                </Typography>
            ) : (
                <Grid container spacing={3}>
                    {products.map((product) => (
                        <Grid key={product.id} item xs={12} sm={6} md={4}>


                            <Card
                                sx={{
                                    height: 380,
                                    display: "flex",
                                    flexDirection: "column",
                                    borderRadius: "16px",
                                    boxShadow: "0px 3px 10px rgba(0,0,0,0.15)",
                                    transition: "0.25s",
                                    "&:hover": {
                                        transform: "scale(1.02)",
                                        boxShadow: "0px 5px 16px rgba(0,0,0,0.25)",
                                    },
                                }}
                            >
                                <Link href={`/products/${product.id}`} passHref legacyBehavior>
                                    <Box
                                        component="a"
                                        sx={{
                                            textDecoration: "none",
                                            color: "inherit",
                                            display: "flex",
                                            flexDirection: "column",
                                            height: "100%",
                                        }}
                                    >

                                        <CardMedia
                                            component="img"
                                            src={product.thumbnail}
                                            alt={product.title}
                                            sx={{
                                                height: 180,
                                                objectFit: "contain",
                                                backgroundColor: "#f5f5f5",
                                                borderTopLeftRadius: "16px",
                                                borderTopRightRadius: "16px",
                                            }}
                                        />

                                        <CardContent sx={{ flexGrow: 1 }}>
                                            <Typography
                                                variant="subtitle1"
                                                sx={{
                                                    fontWeight: 600,
                                                    overflow: "hidden",
                                                    textOverflow: "ellipsis",
                                                    whiteSpace: "nowrap",
                                                }}
                                            >
                                                {product.title}
                                            </Typography>

                                            <Typography variant="body1" sx={{ mt: 1, fontWeight: 600 }}>
                                                ${product.price}
                                            </Typography>

                                            <Typography variant="caption" color="text.secondary">
                                                Category: {product.category}
                                            </Typography>

                                            <Typography
                                                variant="caption"
                                                color="text.secondary"
                                                display="block"
                                            >
                                                Rating: {product.rating}
                                            </Typography>
                                        </CardContent>
                                    </Box>
                                </Link>
                            </Card>
                        </Grid>
                    ))}
                </Grid>
            )}


            <Box
                sx={{
                    mt: 4,
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: 2,
                }}
            >
                <Button
                    variant="outlined"
                    disabled={currentPage === 1}
                    onClick={() => handlePageChange(currentPage - 1)}
                    sx={{ borderRadius: "10px" }}
                >
                    Previous
                </Button>

                <Typography sx={{ fontWeight: 500 }}>
                    Page {currentPage} of {totalPages}
                </Typography>

                <Button
                    variant="contained"
                    disabled={currentPage === totalPages}
                    onClick={() => handlePageChange(currentPage + 1)}
                    sx={{ borderRadius: "10px" }}
                >
                    Next
                </Button>
            </Box>
        </Container>
    );
}
