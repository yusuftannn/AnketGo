import { ApolloProvider } from '@apollo/client';
import { NativeBaseProvider } from 'native-base';
import 'react-native-reanimated';
import client from "../src/Apollo";
import Router from "../src/Router";


export default function RootLayout() {
  return (
    <NativeBaseProvider>
      <ApolloProvider client={client}>
      <Router/>
      </ApolloProvider>
    </NativeBaseProvider>
  )
}
