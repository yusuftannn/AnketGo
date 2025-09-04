import Ionicons from '@expo/vector-icons/Ionicons';
import { TouchableOpacity } from 'react-native';

const AddButton = ({onPress}) => {
  return (
    <TouchableOpacity onPress={onPress} >
      <Ionicons name="checkmark-circle" size={22} color="green" />
    </TouchableOpacity>
  )
}

export default AddButton