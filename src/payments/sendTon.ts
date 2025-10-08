import { TonConnectUI } from '@tonconnect/ui-react';
import { beginCell } from 'ton';
import { v4 as uuidv4 } from 'uuid';
// import{tonweb} from 'tonweb'
import {
  getTxValidUntil,
  RECEIVER_ADDRESS,
  TON_AMOUNT,
} from '../utils/transactionConfig';

export const handleSendTon = async (tonConnectUI: TonConnectUI) => {
  const uniqueHash = uuidv4();
  const message = `TON payment! - ${uniqueHash}`;

  const body = beginCell()
    .storeUint(0, 32)
    .storeBuffer(Buffer.from(message, 'utf-8')) 
    .endCell();

  const tonTransaction = {
    validUntil: getTxValidUntil(),
    messages: [
      {
        address: RECEIVER_ADDRESS.toString(),
        amount: TON_AMOUNT.toString(),
        payload: body.toBoc().toString('base64'),
      },
    ],
  };

  try {
    console.log('TON payment sent frist');

    const result = await tonConnectUI.sendTransaction(tonTransaction, {
      modals: ['before', 'success', 'error'],
    notifications: ['before', 'success', 'error'],
    skipRedirectToWallet: 'ios'
  });   
  
  //  const someTxData = await myAppExplorerService.getTransaction(result.boc);
    // alert('Transaction was sent successfully', someTxData);

   
    console.log('TON payment sent successfully',result.boc);
  } catch (error) {
    console.error('Error sending TON transaction:', error);
  }
};