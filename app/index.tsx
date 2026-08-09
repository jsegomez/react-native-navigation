import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const index = () => {
  return (
    <SafeAreaView>
      <View>
        <Text style={{ color: 'black' }}>index</Text>
      </View>
    </SafeAreaView>
  )
}

export default index;