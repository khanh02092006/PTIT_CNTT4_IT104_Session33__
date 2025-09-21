// reducerCart.ts
type Action = {
    type: string;
    payload: any;
};

const initialState = {
    cart: [
        {
            id: 1,
            title: "Cake",
            price: 10,
            quantity: 3,
        },
        {
            id: 2,
            title: "Hamburger",
            price: 15,
            quantity: 5,
        },
    ],
};

export const reducerCart = (state = initialState, action: Action) => {
    switch (action.type) {
        case "ADD_TO_CART": {
            const item = action.payload;
            const idx = state.cart.findIndex((i) => i.id === item.id);
            if (idx !== -1) {
                // nếu đã có -> cộng thêm quantity từ payload (mặc định 1)
                return {
                    ...state,
                    cart: state.cart.map((c) =>
                        c.id === item.id
                            ? { ...c, quantity: (c.quantity || 0) + (item.quantity || 1) }
                            : c
                    ),
                };
            } else {
                // thêm mới với quantity (mặc định 1)
                const newItem = {
                    id: item.id,
                    title: item.title,
                    price: item.price,
                    quantity: item.quantity || 1,
                };
                return {
                    ...state,
                    cart: [...state.cart, newItem],
                };
            }
        }

        case "INCREMENT": {
            return {
                ...state,
                cart: state.cart.map((c) =>
                    c.id === action.payload.id ? { ...c, quantity: (c.quantity || 0) + 1 } : c
                ),
            };
        }

        case "DECREMENT": {
            return {
                ...state,
                cart: state.cart
                    .map((c) =>
                        c.id === action.payload.id ? { ...c, quantity: (c.quantity || 0) - 1 } : c
                    )
                    .filter((c) => (c.quantity || 0) > 0),
            };
        }

        case "DELETE": {
            return {
                ...state,
                cart: state.cart.filter((c) => c.id !== action.payload.id),
            };
        }

        default:
            return state;
    }
};
