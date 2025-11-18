import { PayXAuth } from './common.interface';

export interface IPrintResponse {
  link: string; // 'https://store.payx.am/Receipt/2025/user_goshuka/productSale/10/6/user_goshuka_5_1148815.pdf';
  res: {
    // printResponse: {
    //   rseq: 0;
    //   crn: '52458275';
    //   sn: 'A5E34C84';
    //   tin: '01354823';
    //   taxpayer: '«ԳՈՇՈՒԿԱ»';
    //   address: 'ԱՋԱՓՆՅԱԿ ԹԱՂԱՄԱՍ ԼԵՎՈՆՅԱՆ Փ. 17';
    //   time: 1759748377000;
    //   fiscal: '42008180';
    //   total: 300.0;
    //   change: 0.0;
    //   qr: 'TIN: 01354823, CRN: 52458275, SERIAL: A5E34C84, Receipt_ID: 5, Receipt_Time: 10/06/25 2:59:37 PM, FISCAL: 42008180, TOTAL_CASH: 0, TOTAL_NONCASH: 300, PREP_USAGE: 0, PARTIAL: 0, TOTAL: 300';
    // };
    // printResponseInfo: {
    //   cashierId: 552;
    //   cardAmount: 300.0;
    //   cashAmount: 0.0;
    //   partialAmount: 0.0;
    //   prePayment: 0.0;
    //   saleType: 2;
    //   receiptType: 0;
    //   receiptSubType: 1;
    //   totalAmount: 300.0;
    //   time: 1759748377000;
    //   items: [
    //     {
    //       receiptProductId: 0;
    //       quantity: 1.0;
    //       dep: 3;
    //       vat: 0.0;
    //       taxRegime: 3;
    //       goodCode: '0';
    //       goodName: 'IT Ծառայություն';
    //       adgCode: '63.99';
    //       unit: 'հատ';
    //       price: 300.0;
    //       totalWithoutTaxes: 300.0;
    //       totalWithTaxes: 300.0;
    //       stockNumber: 0;
    //     },
    //   ];
    // };
    recieptId: number;
    receiptId: number;
    // message: 'Գործողությունը հաջողությամբ կատարվեց';
  };
  historyId: number;
}

export interface IPrintRequest extends PayXAuth {
  cardAmount: number; // Անկանխիկ վճարված գումարի չափը
  uniqueCode: string; //չկրկնվող ունիկալ ID – 'SellerOrder.orderNumber'
  products: {
    adgCode: string; // Ապրանքի ԱՏԳ կոդ / ԱՏԳՏ դասիչ
    goodCode: string; // Ապրանքի բար կոդ / ներքին կոդ
    goodName: string; // Ապրանքի ամբողջական անվանում (ոչ ավել քան 50 նիշ)
    quantity: number; // Ապրանքի քանակ
    unit: string; // Ապրանքի չափման միավոր
    price: number; // Ապրանքի վաճառքի գին (ստորակետից հետո ոչ ավել քան 2 նիշ )
    dep: 1 | 2 | 3 | 7; // 1- ԱԱՀ-ով հարկվող, 2 -ԱԱՀ-ով չհարկվող, 3 - Շրջ.հարկվող, 7 - Միկրոձեռնարկատիրություն
  }[];
}
