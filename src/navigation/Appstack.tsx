import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeScreen from "../screens/HomeScreen";
import DetailsScreen from "../screens/DetailsScreen";



export type RootStackParamList = {
  Home: undefined;
  Details: { itemId: number }; // Example param
};


const Appstack = ( )=> {
  const Stack = createNativeStackNavigator<RootStackParamList>();
    return (
        <>
          <Stack.Navigator 
        initialRouteName="Home"
        screenOptions={{
          headerStyle: { backgroundColor: "#111" },
          headerTintColor: "#fff",
          headerTitleStyle: { fontWeight: "bold" },
        }}
      >
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Details" component={DetailsScreen} />
      </Stack.Navigator>
        </>
    )
};

export default Appstack;