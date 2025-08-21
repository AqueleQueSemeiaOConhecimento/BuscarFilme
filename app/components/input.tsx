import { useState } from "react";
import { KeyboardTypeOptions, StyleSheet, TextInput, View } from "react-native";

type Props = {
    placeholder: string;
    keyboardType?: KeyboardTypeOptions;
    onChangeText: (text: string) => void;
    value?: string;
};

export default function Input({ placeholder, keyboardType, onChangeText, value }: Props) {
    const [isFocused, setIsFocused] = useState(false);

    return (
        <View style={styles.InputContainer}>
            <TextInput 
                placeholder={placeholder}
                placeholderTextColor={'rgba(156, 163, 175, 1)'}
                keyboardType={keyboardType}
                onChangeText={onChangeText}
                value={value}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                style={[
                    styles.Input,
                    isFocused ? styles.InputFocused : '',
                ]}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    InputContainer: {
        width: 320,
        marginVertical: 15,
    },
    Input: {
        width: 320,
        height: 48,
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderRadius: 12,
        backgroundColor: 'rgba(55, 65, 81, 1)',
        color: 'rgba(243, 244, 246, 1)',
    },
    InputFocused: {
        outlineWidth: 0,
        shadowColor: 'transparent',
        borderColor: 'teal',
        borderWidth: 2,
    },
});