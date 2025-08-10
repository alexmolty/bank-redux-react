export const loggerEnhancer = ({getState}) => next => action => {
    console.log(getState());
    console.log(`type : ${action.type}, payload : ${action.payload}`);
    return next(action);
}