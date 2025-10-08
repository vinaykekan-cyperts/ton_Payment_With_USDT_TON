import { Address } from 'ton';
import { toNano } from 'ton';

// 10 min
export const getTxValidUntil = () => Math.floor(Date.now() / 1000) + 600;

// addresses
export const RECEIVER_ADDRESS = Address.parse(
  '0QBHl9HvE4q8giaR5gKwdTl3cvqL6rhKF3KmFSngoI6iUkCo',
);
export const USDT_MASTER_ADDRESS =
  'kQDK03rHKp_ZHxno9AxLGeaH7yjZPBvBWwAIasW3W3fJ7vSl';
export const NOT_MASTER_ADDRESS =
  'EQAvlWFDxGF2lXm67y4yzC17wYKD9A0guwPkMs1gOsM__NOT';

// amount
export const TON_AMOUNT = toNano('0.01');
export const TON_FEE = toNano('0.04');
export const NOT_AMOUNT = toNano('1');  
export const USDT_AMOUNT = 0.06 * 1_000_000;
