import { View, Text, ScrollView } from "react-native"
import React from "react"
import { colors, defaultStyle } from "../styles/styles"
import Header from "../components/Header"
import Heading from "../components/Heading"
import { TouchableOpacity } from "react-native"
import { Button } from "react-native-paper"
import CartItem from "../components/CartItem"

const cartItems = [
  {
    name: "Macbook",
    image: "https://thumbs.dreamstime.com/b/blue-shoes-29507491.jpg",
    product: "fssaok",
    stock: 3,
    price: 300,
    quantity: 2,
  },
  {
    name: "Macbook",
    image: "https://thumbs.dreamstime.com/b/blue-shoes-29507491.jpg",
    product: "fsssasdasok",
    stock: 3,
    price: 300,
    quantity: 2,
  },
  {
    name: "Macbook",
    image: "https://thumbs.dreamstime.com/b/blue-shoes-29507491.jpg",
    product: "fs11ssasdasok",
    stock: 3,
    price: 300,
    quantity: 2,
  },
  {
    name: "Macbook",
    image: "https://thumbs.dreamstime.com/b/blue-shoes-29507491.jpg",
    product: "fs11ssasdasasok",
    stock: 3,
    price: 300,
    quantity: 2,
  },
  {
    name: "Macbook",
    image: "https://thumbs.dreamstime.com/b/blue-shoes-29507491.jpg",
    product: "fs11ssasdaasdasok",
    stock: 3,
    price: 300,
    quantity: 2,
  },
]

const Cart = () => {
  const incrementHandler = (id, qty, stock) => {
    console.log("Increasing",id,qty,stock)
  }
  const decrementHandler = (id, qty) => {
    console.log("Decreasing",id,qty)
  }
  return (
    <View
      style={{
        ...defaultStyle,
        padding: 0,
      }}
    >
      {/* Header */}
      <Header back={true} emptyCart={true} />

      {/* Heading */}
      <Heading
        text1="Carrinho de"
        text2="Compras"
        containerStyle={{ paddingTop: 70, marginLeft: 35 }}
      />

      <View
        style={{
          paddingVertical: 20,
          flex: 1,
        }}
      >
        <ScrollView showsVerticalScrollIndicator={false} >
          {cartItems.map((i, index) => (
            <CartItem
              key={i.product}
              id={i.product}
              name={i.name}
              stock={i.stock}
              amount={i.price}
              imgSrc={i.image}
              index={index}
              qty={i.quantity}
              incrementHandler={incrementHandler}
              decrementHandler={decrementHandler}
            />
          ))}
        </ScrollView>
      </View>

      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          paddingHorizontal: 35,
        }}
      >
        <Text>5 Items</Text>
        <Text>R$5</Text>
      </View>

      <TouchableOpacity>
        <Button
          style={{
            backgroundColor: colors.color3,
            borderRadius: 100,
            padding: 5,
            margin: 30,
          }}
          icon={"cart"}
          textColor={colors.color2}
        >
          Checkout
        </Button>
      </TouchableOpacity>
    </View>
  )
}

export default Cart
