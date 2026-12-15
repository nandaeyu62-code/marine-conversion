export const fields = [['number','매물번호'],['type','어선 종류'],['year','건조연도'],['tonnage','선박 톤수'],['material','선체 재질'],['engine','엔진 제조사 및 마력'],['hours','엔진 사용시간'],['port','선적항'],['location','현재 위치'],['permit','어업허가 관련 정보'],['inspection','선박검사 관련 정보'],['equipment','주요 장비 및 옵션'],['maintenance','수리 및 정비 이력'],['price','판매 희망가격'],['description','상세 설명']] as const;
export const kinds=['연안어선','근해어선','기타 어선','노후 어선'];
export const states=['준비자료','판매중','상담중','거래완료'];
