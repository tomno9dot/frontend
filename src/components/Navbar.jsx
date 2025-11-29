import { Container, Flex, Text, HStack, Button, useColorMode, TableContainer, useColorModeValue} from '@chakra-ui/react'
import { Link } from 'react-router-dom'
import {IoMoon} from "react-icons/io5";

import { LuSunMedium}  from 'react-icons/lu'
import { useProductStore } from '../store/product';
import { SquarePlus } from 'lucide-react';



const Navbar = () => {

    const {colorMode, toggleColorMode} = useColorMode();



    return (
        <Container maxW={"1140PX"} px={4}>
            <Flex
            h={16}
            alighItems={"center"}
            justifyContent={"space-between"}
            flexDir={{
                base: "column",
                sm: "row"
            }}
            >
                <Text
                fontSize={{base: "22", sm: "28"}}
                fontWeight={"bold"}
                textTransform={"uppercase"}
                textAlign={"center"}
                bgGradient={"linear(to-r, cyan.400, blue.500)"}
                bgClip={"text"}
                >
                    <Link to={"/"}>
                    Product Store

                    </Link>

                </Text>
                <HStack spacing={2} alignItems={"center"}>
                    <Link to={"/create"}>
                        <Button>
                      <SquarePlus  />
                        </Button>
                    </Link>
                    <Button onClick={toggleColorMode}>
                        {colorMode ==="light" ? <IoMoon />  : <LuSunMedium size={20}/>}

                    </Button>

                </HStack>

                </Flex>

            </Container>
            
 
            
    )
}
export default Navbar