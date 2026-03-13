const favReducer = (state , action) =>{
    // checking  action type
    switch (action.type) {
        case "TOGGLE" : 
        // checking if photo already in favourites
        const exist = state.find((item) => item.id === action.payload.id)
        // if photo is already in favourite → removeing it
        if (exist) {
            return state.filter((item) => item.id !== action.payload.id)
        }else{
        // if photo is  not in favourite → adding it
            return [...state , action.payload]
        }

        default:
            return state
    }
}

export default favReducer