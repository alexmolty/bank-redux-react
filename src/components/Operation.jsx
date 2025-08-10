import {useState} from "react";
import {deposit, withdraw} from "../actions/accountActions.js";
import {useDispatch} from "react-redux";
import {putQuote} from "../actions/quoteAction.js";

const Operation = () => {
    const [sum, setSum] = useState(0);
    const dispatch = useDispatch();

    function fetchQuote() {
        dispatch(putQuote("Pending..."));
        fetch("https://api.gameofthronesquotes.xyz/v1/random")
            .then(res => res.json())
            .then(data => dispatch(putQuote(data.sentence)))
            .catch(()=> dispatch(putQuote("Falied to fetch quote"))
    )
    }

    return (
        <>
            <div className={"flex justify-center"}>
                <button
                    className={"bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 text-lg rounded-lg"}
                    onClick={() => dispatch(withdraw(sum))}>Withdraw
                </button>
                <input
                    className={"text-center border rounded-lg text-white px-2 py-1 font-bold"}
                    type="number"
                    onChange={e => setSum(+e.target.value)}
                    value={sum}
                />
                <button
                    className={"bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 text-lg rounded-lg"}
                    onClick={() => dispatch(deposit(sum))}>Deposit
                </button>
            </div>
            <div className={"flex justify-center"}>
                <button
                    className={"bg-blue-500 hover:bg-blue-600 text-white font-bold rounded-4xl text-lg py-2 px-9 m-10"}
                    onClick={fetchQuote}
                >Get Quote
                </button>
            </div>
        </>
    );
};

export default Operation;