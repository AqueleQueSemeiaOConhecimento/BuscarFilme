import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

type Props = {
    label: string;
    onPress?: () => void;
}

export default function Button({ label, onPress }: Props) {
    const [isPressed, setIsPressed] = useState(false);
    const [isFocused, setIsFocused] = useState(false);


    return (
        <View style={styles.ContainerButton}>
            <Pressable
                style={[
                    styles.Button,
                    isPressed ? styles.ButtonIsPressed : '',
                ]}
                onPress={onPress}
                onPressIn={() => setIsPressed(true)}
                onPressOut={() => setIsPressed(true)}
            >
                <FontAwesome name="search" size={24} color="#fff" />
                <Text style={styles.Text}>
                    {label}
                </Text>
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    ContainerButton: {
        width: 180,
        height: 56,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
    },
    Button: {
        width: 180,
        height: 56,
        display: 'flex',
        flexDirection: 'row',
        gap: 12,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'rgba(13, 148, 136, 1)',
        borderRadius: 16,
    },
    Text: {
        color: '#fff',
        fontWeight: 700,
        fontSize: 20,
    },
    ButtonIsPressed: {
        outlineWidth: 0,
        shadowColor: 'transparent',
        borderColor: 'teal',
        borderWidth: 2,
    },
});