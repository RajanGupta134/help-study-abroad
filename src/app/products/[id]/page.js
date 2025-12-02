"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
    Container,
    Typography,
    Paper,
    Box,
    Button,
    CircularProgress,
    MobileStepper,
    CardMedia,
    useTheme,
    useMediaQuery,
} from "@mui/material";
import KeyboardArrowLeft from "@mui/icons-material/KeyboardArrowLeft";
import KeyboardArrowRight from "@mui/icons-material/KeyboardArrowRight";

export default function ProductDetailPage() {
    const { id } = useParams();
    const router = useRouter();
    const theme = useTheme();
    const isSmDown = useMediaQuery(theme.breakpoints.down("sm"));

    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [activeStep, setActiveStep] = useState(0);

    useEffect(() => {
        async function fetchProduct() {
            try {
                const res = await fetch(`https://dummyjson.com/products/${id}`);
                if (!res.ok) throw new Error("Failed to fetch product");
                const data = await res.json();
                setProduct(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }
        if (id) fetchProduct();
    }, [id]);

    const maxSteps = product?.images?.length || 0;

    const handleNext = () => {
        setActiveStep((prev) => (prev + 1) % maxSteps);
    };

    const handleBack = () => {
        setActiveStep((prev) => (prev - 1 + maxSteps) % maxSteps);
    };

    if (loading)
        return (
            <Box sx={{ display: "flex", justifyContent: "center", mt: 10 }}>
                <CircularProgress />
            </Box>
        );

    if (error)
        return (
            <Typography color="error" align="center" sx={{ mt: 10 }}>
                {error}
            </Typography>
        );

    if (!product)
        return (
            <Typography align="center" sx={{ mt: 10 }}>
                Product not found.
            </Typography>
        );

    return (
        <Container
            maxWidth="md"
            sx={{
                mt: 4,
                mb: 6,
                display: "flex",
                justifyContent: "center",
            }}
        >
            <Paper
                elevation={4}
                sx={{
                    width: "100%",
                    maxWidth: 700,
                    p: { xs: 2, md: 3 },
                    borderRadius: 3,
                }}
            >
                <Typography
                    variant={isSmDown ? "h5" : "h4"}
                    sx={{ fontWeight: 700, textAlign: "center", mb: 2 }}
                >
                    {product.title}
                </Typography>


                {maxSteps > 0 && (
                    <Box
                        sx={{
                            width: "100%",
                            mx: "auto",
                            mb: 2,
                            borderRadius: 2,
                            overflow: "hidden",
                            boxShadow: 2,
                        }}
                    >
                        <CardMedia
                            component="img"
                            height={isSmDown ? 220 : 340}
                            image={product.images[activeStep]}
                            alt={product.title}
                            sx={{
                                objectFit: "contain",
                                bgcolor: "#f5f5f5",
                            }}
                        />


                        {maxSteps > 1 && (
                            <MobileStepper
                                steps={maxSteps}
                                position="static"
                                activeStep={activeStep}
                                sx={{
                                    justifyContent: "center",
                                    bgcolor: "background.paper",
                                }}
                                nextButton={
                                    <Button size="small" onClick={handleNext}>
                                        Next
                                        <KeyboardArrowRight />
                                    </Button>
                                }
                                backButton={
                                    <Button size="small" onClick={handleBack}>
                                        <KeyboardArrowLeft />
                                        Back
                                    </Button>
                                }
                            />
                        )}
                    </Box>
                )}


                <Typography
                    variant="body1"
                    sx={{
                        mt: 1,
                        mb: 3,
                        textAlign: "justify",
                        lineHeight: 1.5,
                        color: "text.secondary",
                    }}
                >
                    {product.description}
                </Typography>


                <Box
                    sx={{
                        display: "flex",
                        gap: 2,
                        flexWrap: "wrap",
                        mb: 3,
                    }}
                >
                    <Typography variant="h6">
                        Price:{" "}
                        <Box component="span" color="success.main">
                            ${product.price}
                        </Box>
                    </Typography>

                    <Typography variant="subtitle1">Category: {product.category}</Typography>

                    <Typography variant="subtitle1">Rating: {product.rating}</Typography>
                </Box>


                <Box sx={{ textAlign: "center", mt: 2 }}>
                    <Button
                        variant="contained"
                        size={isSmDown ? "medium" : "large"}
                        onClick={() => router.back()}
                        sx={{ px: 4, borderRadius: 2 }}
                    >
                        Back to Products
                    </Button>
                </Box>
            </Paper>
        </Container>
    );
}
