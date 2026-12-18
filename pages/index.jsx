import Head from "next/head";
import { Box, Button, Container, Heading, HStack, Image, SimpleGrid, Stack, Text, VStack } from "@chakra-ui/react";

const sections = [
  { title: "Rice Boxes", price: "£5.50", emoji: "🍚", items: ["Lemon & Lime", "Mild", "Hot", "Extra Hot"] },
  { title: "Burger Boxes", price: "£7", emoji: "🍔", items: ["Beef — Smash Burger, loaded beef fries & a drink", "Chicken — Dipped burger, loaded chicken fries & a drink"] },
  { title: "Milk Cakes", price: "£4", emoji: "🍰", items: ["Lotus", "Oreo"] },
  { title: "Mojitos", price: "£2.50", emoji: "🍹", items: ["Lychee", "Strawberry", "Blueberry", "Original"] },
  { title: "Milk Shakes", price: "£3", emoji: "🥤", items: ["Banana", "Chocolate", "Strawberry", "Vanilla"] },
  { title: "Soft Drinks", price: "£1", emoji: "🥤", items: ["Sprite", "Fanta", "Coca-Cola Zero", "Diet Coca-Cola", "Original Coca-Cola", "Water"] },
];

function MenuCard({ section }) {
  return (
    <Box bg="white" border="2px solid" borderColor="#f2d7c4" borderRadius="2xl" p={{ base: 5, md: 6 }} boxShadow="0 7px 0 #f1dfd1" h="100%">
      <HStack justify="space-between" align="flex-start" mb={4}>
        <HStack spacing={3}>
          <Text fontSize="2xl">{section.emoji}</Text>
          <Heading as="h3" fontSize={{ base: "xl", md: "2xl" }} textTransform="uppercase">{section.title}</Heading>
        </HStack>
        <Text bg="#ff6900" color="white" px={3} py={1.5} borderRadius="full" fontWeight="900" fontSize="sm" whiteSpace="nowrap">{section.price}</Text>
      </HStack>
      <Stack spacing={3}>
        {section.items.map((item) => (
          <HStack key={item} align="flex-start" spacing={3}>
            <Box mt="7px" w="7px" h="7px" flexShrink={0} borderRadius="full" bg="#ff6900" />
            <Text color="#624532" fontWeight="600" lineHeight="1.5">{item}</Text>
          </HStack>
        ))}
      </Stack>
    </Box>
  );
}

export default function Home() {
  return (
    <>
      <Head>
        <title>Munchin Box | Opening Week Menu</title>
        <meta name="description" content="Explore the Munchin Box opening week menu." />
        <meta name="theme-color" content="#ff6900" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <Box as="main" bg="#ff6900" color="#21130d">
        <Box minH={{ base: "88svh", md: "100svh" }} px={5} py={{ base: 12, md: 16 }} display="flex" alignItems="center" justifyContent="center" textAlign="center" position="relative" overflow="hidden">
          <VStack spacing={5} maxW="850px" position="relative" zIndex={1}>
            <Image src="/munchin-logo.webp" alt="Munchin Box" width={{ base: "min(92vw, 620px)", md: "680px" }} maxW="100%" objectFit="contain" filter="drop-shadow(0 12px 0 rgba(70,24,0,.12))" />
            <Text color="#fff5e9" fontSize="xs" fontWeight="900" letterSpacing=".22em" textTransform="uppercase">Big flavour. Boxed up.</Text>
            <Heading as="h1" color="white" fontSize={{ base: "4xl", sm: "6xl", md: "7xl" }} lineHeight=".95" letterSpacing="-.055em" textTransform="uppercase" textShadow="0 5px 0 #6d2608">Opening week<br />menu</Heading>
            <Text maxW="520px" fontSize={{ base: "md", md: "xl" }} fontWeight="700">Good food. Big portions. Serious flavour.</Text>
            <Button as="a" href="#opening-menu" bg="#21130d" color="white" rounded="full" px={8} py={7} h="auto" fontWeight="900" letterSpacing=".06em" textTransform="uppercase" boxShadow="0 6px 0 rgba(89,30,0,.28)" _hover={{ bg: "#3a2116", transform: "translateY(3px)" }}>View opening week menu ↓</Button>
          </VStack>
        </Box>
        <Box as="section" id="opening-menu" bg="#fff4e9" py={{ base: 16, md: 20 }} px={5}>
          <Container maxW="container.lg">
            <VStack spacing={3} textAlign="center" mb={10}>
              <Text color="#e94312" fontSize="xs" fontWeight="900" letterSpacing=".2em" textTransform="uppercase">Freshly made at Munchin Box</Text>
              <Heading as="h2" fontSize={{ base: "4xl", md: "6xl" }} lineHeight=".95" letterSpacing="-.05em" textTransform="uppercase">Opening week menu</Heading>
              <Text color="#76513b" fontWeight="600">Pick your favourites.</Text>
            </VStack>
            <SimpleGrid columns={{ base: 1, md: 2 }} spacing={5}>
              {sections.map((section) => <MenuCard key={section.title} section={section} />)}
            </SimpleGrid>
            <Text textAlign="center" color="#8a6b57" fontSize="sm" fontWeight="600" mt={9}>Thank you for supporting Munchin Box ❤️</Text>
          </Container>
        </Box>
      </Box>
      <Box as="footer" bg="#21130d" color="#fff4e9" textAlign="center" py={6} px={4} fontSize="xs" fontWeight="800" letterSpacing=".12em" textTransform="uppercase">© Munchin Box · Opening Week</Box>
    </>
  );
}
