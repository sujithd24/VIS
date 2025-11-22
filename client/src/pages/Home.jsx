import { Box, Button, Typography } from "@mui/joy"
import { useNavigate } from "react-router-dom"
import ImageSlider from "../components/ImageSlider"
import slide1 from "../assets/images/slides/slide1.png"
import slide2 from "../assets/images/slides/slide2.png"
import slide3 from "../assets/images/slides/slide3.png"
import slide4 from "../assets/images/slides/slide4.png"
import ProductCard from "../components/ProductCard"

const Home = () => {
  const navigate = useNavigate();

  const img = [
    slide1,
    slide2,
    slide3,
    slide4,
  ]

  const categories = [
  {
    name: "Mattresses & Beddings",
    img: slide3
  },
  {
    name: "Beds & Side Tables",
    img: slide3
  },
  {
    name: "Pillows & Cushions",
    img: slide3
  },
  {
    name: "Sofas & Seating",
    img: slide3
  },
  {
    name: "Wardrobes & Dressing Tables",
    img: slide3
  },
  {
    name: "Chairs & WFH Furniture",
    img: slide3
  }
];

    return (
      <Box sx={{ display:"flex", flexDirection:'column', gap:4, p:2 , width:'100%' , height:'100%'}} >
        <Box sx={{ display:"flex",width:'100%' }} >
          <ImageSlider images={img} />
        </Box>
        <Box sx={{ display:'flex', width:'100%' , justifyContent:'center', flexDirection: 'column', alignItems: 'center', gap: 2 }} >
          <Typography level="h2">Shop by Category</Typography>
          <ProductCard categories={categories} />
          <Button size="lg" onClick={() => navigate('/products')}>
            View All Products
          </Button>
        </Box>
      </Box>
    )
}
export default Home