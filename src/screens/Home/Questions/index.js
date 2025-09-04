import { useSubscription } from '@apollo/client';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import Loading from "../../../components/Loading";
import { GET_QUESTIONS_SUBSCRIPTION } from "./queries";

const Questions = () => {
    const { loading, error, data } = useSubscription(GET_QUESTIONS_SUBSCRIPTION);

    if (loading) {
        return <Loading/>
    }

    if (error) {
        return <Text style={styles.errorText}>{JSON.stringify(error)}</Text>;
    }

    const renderItem = ({ item }) => (
        <View style={styles.card}>
            <Text style={styles.questionText}>{item.text}</Text>
        </View>
    );

    return (
        <FlatList
            data={data?.questions}
            keyExtractor={(item) => item.id.toString()}
            renderItem={renderItem}
            contentContainerStyle={styles.listContainer}
        />
    );
};

const styles = StyleSheet.create({
    listContainer: {
        padding: 16,
    },
    card: {
        backgroundColor: '#f2f2f2',
        padding: 16,
        borderRadius: 8,
        marginBottom: 12,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
    },
    questionText: {
        fontSize: 16,
        color: '#333',
    },
    infoText: {
        marginTop: 20,
        textAlign: 'center',
        fontSize: 16,
    },
    errorText: {
        marginTop: 20,
        textAlign: 'center',
        color: 'red',
        fontSize: 16,
    }
});

export default Questions;
