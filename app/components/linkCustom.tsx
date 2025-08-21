import AntDesign from '@expo/vector-icons/AntDesign';
import { useState } from 'react';
import { Linking, StyleSheet, Text, TouchableOpacity, View } from "react-native";

type Props = {
    label: string;
    nameIcon: any;
    url: string;
};

export default function LinkCustom({ label, url, nameIcon }: Props) {
    const [isPressed, setIsPressed] = useState(false);
    
    const handleClick = async () => {
        const tentandoAbrirLink = await Linking.canOpenURL(url);

        if (tentandoAbrirLink) {
            await Linking.openURL(url);
        }   else    {
            alert(`Não foi possível abrir a URL: ${url}`);
        }
    };

    return (
        <View>
            <TouchableOpacity 
                style={[styles.link, isPressed ? styles.buttonIsPressed : '']} 
                onPress={handleClick}
                onPressIn={() => setIsPressed(true)}
                onPressOut={() => setIsPressed(true)}
            >
                <AntDesign name={nameIcon} size={24} color="rgba(45, 212, 191, 1)" />
                <Text style={styles.text}>
                    {label}
                </Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    link: {
        backgroundColor: 'rgba(17, 24, 39, 0.5)',
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 8,
        width: 180,
        height: 44,
        borderRadius: 16,
        borderWidth: 3,
        borderStyle: 'solid',
        borderColor: 'rgba(45, 212, 191, 1)',
    },
    text: {
        color: 'rgba(45, 212, 191, 1)',
        letterSpacing: 2,
        fontSize: 18,
        fontWeight: 500,
    },
    buttonIsPressed: {
        backgroundColor: 'rgba(17, 24, 39, 1)',
    },
});