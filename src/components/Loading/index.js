import LottieView from 'lottie-react-native';
import { View } from 'react-native';

const Loading = () => {
  return (
    <View>
      <LottieView
        autoPlay
        style={{
          width: '100%',
          height: '100%',
          backgroundColor: '#eee',
        }}
        source={require('./animations/loading.json')}
      />
    </View>
  )
}

export default Loading