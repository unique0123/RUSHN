import { useTheme } from "@react-navigation/native";
import { ReactNode } from "react";
import {Text, StyleProp, TextProps, TextStyle } from "react-native";
import { RFValue } from "react-native-responsive-fontsize";

export interface CustomTextProps extends TextProps {
    children: ReactNode;
    color: 
    | "primary"
    | "dark"
    | "black"
    |"light"

    size?: 
    | "large"
    | "xlarge"
    | "base"
    | "small"
    | "xsmall"
    | "xxsmall"
    | "medium"
    | "xxlarge"
    | "xxxlarge"

    center?: boolean;
    capitalize?: boolean;
    underline?: boolean;
    marginTop?: number;
    marginBottom?: number;
    marginRight?: number;
    marginLeft?: number;
    lineHeight?: number;
    numberOfLines?: number;
    style?: StyleProp<TextStyle>;   
}


const fontSize = {
    large: RFValue(16),
    xlarge: RFValue(20),
    xxlarge: RFValue(24),
    xxxlarge: RFValue(28),
    base: RFValue(12),
    medium: RFValue(14),
    small: RFValue(10),
    xsmall: RFValue(8),
    xxsmall: RFValue(6),

}

const useTextyStyle = (
    fontFamily: string,
    {
        color,
        size = "base",
        center,
        capitalize,
        underline,
        marginBottom,
        marginRight,
        marginTop,
        marginLeft,
        lineHeight,

    }: CustomTextProps): TextStyle => {
        const {colors} = useTheme();

        const fontColors = {
            primary: colors.text,
            
        }

        return {
            fontFamily,
           color: colors.text,
           fontSize: fontSize[size],
           textAlign: center? "center" : "left",
           textTransform: capitalize ? "capitalize" : "none",
            textDecorationLine: underline ? "underline" : "none",
            flexShrink: 1,
            marginTop,
            marginBottom,
            marginLeft,
            marginRight,
            lineHeight,
           
        };

    };


    export function HeadingText(props: CustomTextProps) {
        const textStyle = useTextyStyle("BebasNeue-Regular", props);

        return (
        <Text
        style={[
            textStyle, props.style]}
            allowFontScaling={false}
            numberOfLines={props.numberOfLines}
            >
                {props.children}

        </Text>
    );
    }


    export function SemiboldText(props: CustomTextProps) {
        const textStyle = useTextyStyle("PlusJakartaSans-SemiBold", props);

        return (
        <Text
        style={[
            textStyle, props.style]}
            allowFontScaling={false}
            numberOfLines={props.numberOfLines}
            >
                {props.children}

        </Text>
    );
    }

    export function MediumText(props: CustomTextProps) {
        const textStyle = useTextyStyle("PlusJakartaSans-Medium", props);

        return (
        <Text
        style={[
            textStyle, props.style]}
            allowFontScaling={false}
            numberOfLines={props.numberOfLines}
            >
                {props.children}

        </Text>
    );
    }
    

    export function BoldText(props: CustomTextProps) {
        const textStyle = useTextyStyle("PlusJakartaSans-Bold", props);

        return (
        <Text
        style={[
            textStyle, props.style]}
            allowFontScaling={false}
            numberOfLines={props.numberOfLines}
            >
                {props.children}

        </Text>
    );
    }


