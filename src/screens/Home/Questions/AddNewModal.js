import { useMutation } from '@apollo/client';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Box, Button, Heading } from 'native-base';
import { useState } from 'react';
import { StyleSheet, TextInput } from 'react-native';
import { ADD_NEW_QUESTION_MUTATION } from "./queries";


const AddNewModal = ({closeModal}) => {
  const [addNewQuestion,{loading, error}] = useMutation(ADD_NEW_QUESTION_MUTATION)

  const [title, setTitle] = useState('');
  const [options, setOptions] = useState([{ text: "" }, { text: "" }]);

  const handleAnswerChange = (value, i) => {
    const data = [...options];
    data[i].text = value;
    setOptions(data);
  };

  const handleAddAnswer = () => {
    if(options.length >= 5){
      return
    }
    setOptions([...options, { text: "" }]);
  }

  const handleSave = async () => {
    const options_data = options.filter(item => item.text !== "")
    
    if(!title || options_data.length < 2){
      return
    }

    await addNewQuestion({
      variables: {
        title,
        options: options_data
      }
    })

    closeModal()

    // toast.show({
    //   title: "Question Added",
    //   placement:"top",
    //   status: "success",
    // })
  }

  return (
    <Box p={6} backgroundColor="#ddd" flex={1}>
      <Box p="6" flex={1}>
        <Heading mb="2">Add New Question</Heading>

        <TextInput
          style={styles.input}
          placeholder="Enter your question"
          placeholderTextColor="#686565"
          value={title}
          onChangeText={setTitle}
        />
        <Heading mt="6" mb="2">Answers:</Heading>
        {options.map((item, i) => (
          <TextInput
            style={styles.input}
            placeholder="Enter a new answer"
            placeholderTextColor="#686565"
            key={i}
            value={item.text}
            onChangeText={(value) => handleAnswerChange(value, i)}
          />
        ))}
        
        <Box
          mt="2"
          alignItems={{
            base: 'flex-end',
          }}
        >
          <Button 
          colorScheme={"blueGray"} 
          size="xs"
          alignItems={{
            base:"flex-end"
          }}
          disabled={options.length >= 5}
          onPress={handleAddAnswer}
          leftIcon={<Ionicons name='add-circle' color={"#fff"} size={26} />}          
          />  
        </Box>
        
        <Box>
          <Button size={"lg"} onPress={handleSave} isLoading={loading}>Save</Button>
        </Box>
      </Box>
    </Box>
  );
};

const styles = StyleSheet.create({
  input: {
    fontSize: 18,
    borderColor: '#686565',
    borderWidth: 1,
    borderRadius: 4,
    padding: 10,
    marginBottom: 8,
    backgroundColor: 'white',
  },
});

export default AddNewModal;