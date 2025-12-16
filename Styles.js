import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },

    mainHeader: {
        flexDirection: 'row',
        width: "100%",
        paddingTop: '20%',
        paddingBottom: '5%',
        alignItems: 'center',
        justifyContent: "space-around",
        backgroundColor: "#ebe9e9ff",
        position: "relative"

    },

    headerContainer: {
        alignItems: 'center',
        width: '100%',
        paddingTop: '40%',
        marginBottom: '2%',
    },

    headerText: {
        fontSize: 40,

    },

    bodyContainer: {
        flex: 1,
        width: '100%',
        alignItems: 'center',
    },

    friendsBodyContainer: {
        flex: 1,
        width: '100%',
        alignItems: 'flex-start',
        margin: '2%',
        padding: '2%',
    },

    friendsListText: {
        fontSize: 20,
    },

    buttonContainer: {
        backgroundColor: '#000',
        width: '40%',
        padding: '3%',
        margin: '3%',
        borderRadius: '10%',
        justifyContent: 'center',
    },

    loginInputContainer: {
        backgroundColor: 'gray',
        width: '75%',
        padding: '5%',
        marginVertical: '3%',
        borderRadius: '10%',
    },

    overlay: {
        position: "absolute",
        top: 0,
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: "rgba(0,0,0,0.5)",
    },

    modalBox: {
        width: "100%",
        padding: '3%',
        backgroundColor: "white",
        alignItems: "center",
    },

    startGameOverlay: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: "rgba(0,0,0,0.5)",
    },

    startGameModalBox: {
        width: "70%",
        height: '20%',
        padding: '10%',
        backgroundColor: "white",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: '5%'
    },

    modalText: {
        fontSize: 25,
    },

    loginButtonContainer: {
        backgroundColor: 'gray',
        width: '100%',
        padding: '3%',
        margin: '3%',
        borderRadius: '10%',
    },

    createAccountInputContainer: {
        backgroundColor: 'lightgray',
        width: '50%',
        padding: '5%',
        marginVertical: '3%',
        borderRadius: '10%',
    },

    createHeaderContainer: {
        alignItems: 'center',
        width: '100%',
        paddingTop: '25%',
        marginBottom: '2%',
    },

    accountInfoContainer: {
        alignItems: 'flex-start',
        paddingTop: '5%',
    },

    accountInfoHeader: {
        paddingLeft: '2%',
    },

    accountInfoText: {
        fontSize: 20,
        backgroundColor: 'lightgray',
        width: '100%',
        paddingVertical: '3%',
        paddingLeft: '2%',
    },

    bottomSheetContainer: {
        flex: 1,
        justifyContent: "flex-end",
    },

    exitOptions: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginTop: 20, 
        width: '100%'
    },

    exitOptionsText: {
        fontSize: 20,
        padding: 10
    },

    textInput: {
        padding: '2%',
        fontSize: 20,
    },

    accountUpdates: {
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: '10%',
        marginLeft: '2%',
        padding: '5%',
        borderWidth: 1,
        width: '95%',
    },

    crosswordContainer: {
        alignItems: 'center',
        width: '100%',
        paddingTop: '5%',
        marginBottom: '2%',
    },

})

export default styles; 