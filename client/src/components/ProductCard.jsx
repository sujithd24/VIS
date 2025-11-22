import { Card, CardCover, CardContent, Typography, Box } from "@mui/joy";



export default function ProductCard({categories = [] }) {
  return (
    <Box
      sx={{
        width: "100%",
        p: 4,
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: 4
      }}
    >
      {categories.map((item, index) => (
        <Card
          key={index}
          variant="outlined"
          sx={{
            width: 260,
            height: 260,
            borderRadius: "16px",
            boxShadow: "md",
            transition: "0.3s",
            cursor: "pointer",
            "&:hover": {
              boxShadow: "lg",
              transform: "translateY(-4px)"
            }
          }}
        >
          <CardCover>
            <img
              src={item.img}
              alt={item.name}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                borderRadius: "16px"
              }}
            />
          </CardCover>

          <CardContent
            sx={{
              position: "absolute",
              bottom: 0,
              width: "100%",
              textAlign: "center",
              bgcolor: "rgba(255,255,255,0.85)",
              backdropFilter: "blur(6px)",
              py: 1.5,
              borderBottomLeftRadius: "16px",
              borderBottomRightRadius: "16px",
              left: 0,
            }}
          >
            <Typography level="body-lg" fontWeight="lg">
              {item.name}
            </Typography>
          </CardContent>
        </Card>
      ))}
    </Box>
  );
}
