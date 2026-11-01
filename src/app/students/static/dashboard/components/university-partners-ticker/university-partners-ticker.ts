import { ChangeDetectionStrategy, Component } from '@angular/core';

export type EmblemType =
  | 'flame'
  | 'shield-lion'
  | 'shield-book'
  | 'shield-cross'
  | 'portico'
  | 'sunburst'
  | 'crest-tree'
  | 'monogram';

export interface PartnerUniversity {
  readonly name: string;
  readonly countryCode: string;
  readonly countryName: string;
  readonly displayMain: string;
  readonly displaySub: string;
  readonly brandColor: string;
  readonly emblemType: EmblemType;
  readonly isSerif: boolean;
}

export const ALL_PARTNER_UNIVERSITIES: readonly PartnerUniversity[] = [
  { name: 'Curtin University', countryCode: 'AU', countryName: 'Australia', displayMain: 'Curtin', displaySub: 'UNIVERSITY', brandColor: '#002B49', emblemType: 'crest-tree', isSerif: false },
  { name: 'Griffith University', countryCode: 'AU', countryName: 'Australia', displayMain: 'Griffith', displaySub: 'UNIVERSITY', brandColor: '#CC0000', emblemType: 'flame', isSerif: false },
  { name: 'James Cook University', countryCode: 'AU', countryName: 'Australia', displayMain: 'JAMES COOK', displaySub: 'UNIVERSITY · AUSTRALIA', brandColor: '#004B87', emblemType: 'sunburst', isSerif: false },
  { name: 'Monash University', countryCode: 'AU', countryName: 'Australia', displayMain: 'MONASH', displaySub: 'University', brandColor: '#006DAE', emblemType: 'shield-book', isSerif: false },
  { name: 'University of Adelaide', countryCode: 'AU', countryName: 'Australia', displayMain: 'ADELAIDE', displaySub: 'THE UNIVERSITY OF ADELAIDE', brandColor: '#13294B', emblemType: 'shield-lion', isSerif: true },
  { name: 'University of New South Wales', countryCode: 'AU', countryName: 'Australia', displayMain: 'UNSW', displaySub: 'SYDNEY · AUSTRALIA', brandColor: '#CC9900', emblemType: 'sunburst', isSerif: false },
  { name: 'University of Newcastle', countryCode: 'AU', countryName: 'Australia', displayMain: 'NEWCASTLE', displaySub: 'THE UNIVERSITY OF NEWCASTLE', brandColor: '#1D3B58', emblemType: 'portico', isSerif: false },
  { name: 'University of Queensland', countryCode: 'AU', countryName: 'Australia', displayMain: 'QUEENSLAND', displaySub: 'THE UNIVERSITY OF QUEENSLAND', brandColor: '#49075E', emblemType: 'shield-book', isSerif: true },
  { name: 'University of Sydney', countryCode: 'AU', countryName: 'Australia', displayMain: 'SYDNEY', displaySub: 'THE UNIVERSITY OF SYDNEY', brandColor: '#E64626', emblemType: 'shield-lion', isSerif: true },
  { name: 'University of Tasmania', countryCode: 'AU', countryName: 'Australia', displayMain: 'TASMANIA', displaySub: 'UNIVERSITY OF TASMANIA', brandColor: '#004B32', emblemType: 'crest-tree', isSerif: true },
  { name: 'University of Western Australia', countryCode: 'AU', countryName: 'Australia', displayMain: 'UWA', displaySub: 'WESTERN AUSTRALIA', brandColor: '#112F66', emblemType: 'sunburst', isSerif: true },
  { name: 'Western Sydney University', countryCode: 'AU', countryName: 'Australia', displayMain: 'WESTERN SYDNEY', displaySub: 'UNIVERSITY', brandColor: '#990033', emblemType: 'sunburst', isSerif: false },
  { name: 'Karl Landsteiner University of Health Sciences', countryCode: 'AT', countryName: 'Austria', displayMain: 'KARL LANDSTEINER', displaySub: 'HEALTH SCIENCES', brandColor: '#006699', emblemType: 'shield-cross', isSerif: false },
  { name: 'Danube Private University', countryCode: 'AT', countryName: 'Austria', displayMain: 'DPU', displaySub: 'DANUBE PRIVATE UNIVERSITY', brandColor: '#003366', emblemType: 'portico', isSerif: true },
  { name: 'Dr. Assen Zlatarov University', countryCode: 'BG', countryName: 'Bulgaria', displayMain: 'ASSEN ZLATAROV', displaySub: 'UNIVERSITY', brandColor: '#1B365D', emblemType: 'shield-book', isSerif: false },
  { name: 'Medical University of Pleven', countryCode: 'BG', countryName: 'Bulgaria', displayMain: 'MU PLEVEN', displaySub: 'FACULTY OF MEDICINE', brandColor: '#005A9C', emblemType: 'shield-cross', isSerif: false },
  { name: 'Medical University of Plovdiv', countryCode: 'BG', countryName: 'Bulgaria', displayMain: 'MU PLOVDIV', displaySub: 'FACULTY OF MEDICINE', brandColor: '#8A1538', emblemType: 'shield-cross', isSerif: false },
  { name: 'Medical University of Sofia', countryCode: 'BG', countryName: 'Bulgaria', displayMain: 'MU SOFIA', displaySub: 'MEDICAL UNIVERSITY', brandColor: '#003B71', emblemType: 'shield-cross', isSerif: false },
  { name: 'Medical University of Varna', countryCode: 'BG', countryName: 'Bulgaria', displayMain: 'MU VARNA', displaySub: 'MEDICAL UNIVERSITY', brandColor: '#006341', emblemType: 'shield-cross', isSerif: false },
  { name: 'Sofia University “St. Kliment Ohridski”', countryCode: 'BG', countryName: 'Bulgaria', displayMain: 'SOFIA UNIV.', displaySub: 'ST. KLIMENT OHRIDSKI', brandColor: '#0C2340', emblemType: 'shield-lion', isSerif: true },
  { name: 'Trakia University', countryCode: 'BG', countryName: 'Bulgaria', displayMain: 'TRAKIA', displaySub: 'UNIVERSITY', brandColor: '#2D68C4', emblemType: 'crest-tree', isSerif: false },
  { name: 'St. George\'s University', countryCode: 'GD', countryName: 'Grenada', displayMain: 'ST. GEORGE’S', displaySub: 'SCHOOL OF MEDICINE', brandColor: '#002855', emblemType: 'shield-cross', isSerif: true },
  { name: 'University of Zagreb', countryCode: 'HR', countryName: 'Croatia', displayMain: 'ZAGREB', displaySub: 'UNIVERSITY OF ZAGREB', brandColor: '#00338D', emblemType: 'portico', isSerif: true },
  { name: 'University of Rijeka', countryCode: 'HR', countryName: 'Croatia', displayMain: 'RIJEKA', displaySub: 'FACULTY OF MEDICINE', brandColor: '#1C3F94', emblemType: 'portico', isSerif: false },
  { name: 'University of Split', countryCode: 'HR', countryName: 'Croatia', displayMain: 'SPLIT', displaySub: 'UNIVERSITY OF SPLIT', brandColor: '#00539B', emblemType: 'crest-tree', isSerif: false },
  { name: 'European University Cyprus', countryCode: 'CY', countryName: 'Cyprus', displayMain: 'EUC', displaySub: 'EUROPEAN UNIVERSITY', brandColor: '#103058', emblemType: 'monogram', isSerif: false },
  { name: 'Girne American University', countryCode: 'CY', countryName: 'Cyprus', displayMain: 'GAU', displaySub: 'GIRNE AMERICAN UNIV.', brandColor: '#8B1E3F', emblemType: 'sunburst', isSerif: false },
  { name: 'University of Nicosia', countryCode: 'CY', countryName: 'Cyprus', displayMain: 'NICOSIA', displaySub: 'UNIVERSITY OF NICOSIA', brandColor: '#0B2545', emblemType: 'shield-book', isSerif: false },
  { name: 'Charles University – Faculty (Hradec Králové)', countryCode: 'CZ', countryName: 'Czech Republic', displayMain: 'CHARLES UNIV.', displaySub: 'HRADEC KRÁLOVÉ', brandColor: '#B30838', emblemType: 'shield-lion', isSerif: true },
  { name: 'Charles University – Faculty (Pilsen)', countryCode: 'CZ', countryName: 'Czech Republic', displayMain: 'CHARLES UNIV.', displaySub: 'FACULTY · PILSEN', brandColor: '#990000', emblemType: 'shield-lion', isSerif: true },
  { name: 'Masaryk University – Faculty of Medicine (Brno)', countryCode: 'CZ', countryName: 'Czech Republic', displayMain: 'MASARYK', displaySub: 'FACULTY OF MEDICINE', brandColor: '#002776', emblemType: 'shield-book', isSerif: false },
  { name: 'Palacký University – Faculty of Medicine (Olomouc)', countryCode: 'CZ', countryName: 'Czech Republic', displayMain: 'PALACKÝ', displaySub: 'UNIVERSITY OLOMOUC', brandColor: '#004B87', emblemType: 'portico', isSerif: true },
  { name: 'University of Ostrava', countryCode: 'CZ', countryName: 'Czech Republic', displayMain: 'OSTRAVA', displaySub: 'FACULTY OF MEDICINE', brandColor: '#007A87', emblemType: 'monogram', isSerif: false },
  { name: 'University of Tartu – Faculty of Medicine', countryCode: 'EE', countryName: 'Estonia', displayMain: 'TARTU', displaySub: 'FACULTY OF MEDICINE', brandColor: '#00356B', emblemType: 'portico', isSerif: true },
  { name: 'National and Kapodistrian University of Athens', countryCode: 'GR', countryName: 'Greece', displayMain: 'NKUA ATHENS', displaySub: 'MEDICINE · EST. 1837', brandColor: '#003865', emblemType: 'portico', isSerif: true },
  { name: 'Aristotle University of Thessaloniki', countryCode: 'GR', countryName: 'Greece', displayMain: 'ARISTOTLE', displaySub: 'UNIVERSITY OF THESSALONIKI', brandColor: '#1E398B', emblemType: 'shield-lion', isSerif: true },
  { name: 'University of Crete', countryCode: 'GR', countryName: 'Greece', displayMain: 'CRETE', displaySub: 'SCHOOL OF MEDICINE', brandColor: '#204E78', emblemType: 'sunburst', isSerif: false },
  { name: 'Semmelweis University', countryCode: 'HU', countryName: 'Hungary', displayMain: 'SEMMELWEIS', displaySub: 'UNIVERSITY · BUDAPEST', brandColor: '#0F2D59', emblemType: 'shield-cross', isSerif: true },
  { name: 'University of Debrecen', countryCode: 'HU', countryName: 'Hungary', displayMain: 'DEBRECEN', displaySub: 'UNIVERSITY OF DEBRECEN', brandColor: '#224075', emblemType: 'portico', isSerif: true },
  { name: 'University of Pécs', countryCode: 'HU', countryName: 'Hungary', displayMain: 'PÉCS', displaySub: 'UNIVERSITY OF PÉCS · 1367', brandColor: '#800020', emblemType: 'portico', isSerif: true },
  { name: 'University of Szeged', countryCode: 'HU', countryName: 'Hungary', displayMain: 'SZEGED', displaySub: 'UNIVERSITY OF SZEGED', brandColor: '#193962', emblemType: 'portico', isSerif: true },
  { name: 'Royal College of Surgeons in Ireland', countryCode: 'IE', countryName: 'Ireland', displayMain: 'RCSI', displaySub: 'SURGEONS IN IRELAND', brandColor: '#13355C', emblemType: 'shield-cross', isSerif: true },
  { name: 'Trinity College Dublin', countryCode: 'IE', countryName: 'Ireland', displayMain: 'TRINITY COLLEGE', displaySub: 'DUBLIN · EST. 1592', brandColor: '#004280', emblemType: 'shield-book', isSerif: true },
  { name: 'University College Cork', countryCode: 'IE', countryName: 'Ireland', displayMain: 'UCC', displaySub: 'COLLEGE CORK', brandColor: '#C8102E', emblemType: 'shield-lion', isSerif: true },
  { name: 'University College Dublin', countryCode: 'IE', countryName: 'Ireland', displayMain: 'UCD', displaySub: 'DUBLIN · IRELAND', brandColor: '#003865', emblemType: 'shield-book', isSerif: false },
  { name: 'Riga Stradiņš University (RSU)', countryCode: 'LV', countryName: 'Latvia', displayMain: 'RSU', displaySub: 'RĪGA STRADIŅŠ UNIVERSITY', brandColor: '#871822', emblemType: 'shield-cross', isSerif: false },
  { name: 'University of Latvia (Faculty of Medicine, Riga)', countryCode: 'LV', countryName: 'Latvia', displayMain: 'LATVIA', displaySub: 'FACULTY OF MEDICINE', brandColor: '#003B70', emblemType: 'portico', isSerif: true },
  { name: 'Lithuanian University of Health Sciences (Kaunas)', countryCode: 'LT', countryName: 'Lithuania', displayMain: 'LSMU', displaySub: 'HEALTH SCIENCES KAUNAS', brandColor: '#9B1B32', emblemType: 'shield-cross', isSerif: false },
  { name: 'Vilnius University', countryCode: 'LT', countryName: 'Lithuania', displayMain: 'VILNIUS', displaySub: 'FACULTY OF MEDICINE', brandColor: '#77002E', emblemType: 'portico', isSerif: true },
  { name: 'IMU University', countryCode: 'MY', countryName: 'Malaysia', displayMain: 'IMU', displaySub: 'INTERNATIONAL MEDICAL UNIV', brandColor: '#1B365D', emblemType: 'shield-cross', isSerif: false },
  { name: 'Taylor\'s University', countryCode: 'MY', countryName: 'Malaysia', displayMain: 'TAYLOR’S', displaySub: 'UNIVERSITY', brandColor: '#800020', emblemType: 'monogram', isSerif: false },
  { name: 'Manipal University College Malaysia', countryCode: 'MY', countryName: 'Malaysia', displayMain: 'MANIPAL', displaySub: 'UNIVERSITY COLLEGE', brandColor: '#D22630', emblemType: 'shield-cross', isSerif: false },
  { name: 'Mahsa University', countryCode: 'MY', countryName: 'Malaysia', displayMain: 'MAHSA', displaySub: 'UNIVERSITY', brandColor: '#12416E', emblemType: 'shield-book', isSerif: false },
  { name: 'University of Cyberjaya', countryCode: 'MY', countryName: 'Malaysia', displayMain: 'CYBERJAYA', displaySub: 'UNIVERSITY OF CYBERJAYA', brandColor: '#0C2340', emblemType: 'monogram', isSerif: false },
  { name: 'UCSI University', countryCode: 'MY', countryName: 'Malaysia', displayMain: 'UCSI', displaySub: 'UNIVERSITY', brandColor: '#C8102E', emblemType: 'monogram', isSerif: false },
  { name: 'Segi University and Colleges', countryCode: 'MY', countryName: 'Malaysia', displayMain: 'SEGi', displaySub: 'UNIVERSITY & COLLEGES', brandColor: '#003A70', emblemType: 'sunburst', isSerif: false },
  { name: 'AIMST University', countryCode: 'MY', countryName: 'Malaysia', displayMain: 'AIMST', displaySub: 'UNIVERSITY', brandColor: '#006341', emblemType: 'crest-tree', isSerif: false },
  { name: 'Quest International University', countryCode: 'MY', countryName: 'Malaysia', displayMain: 'QIU', displaySub: 'QUEST INTERNATIONAL', brandColor: '#005A9C', emblemType: 'monogram', isSerif: false },
  { name: 'Royal College of Surgeons in Ireland and University College Dublin Malaysia Campus (RUMC)', countryCode: 'MY', countryName: 'Malaysia', displayMain: 'RUMC', displaySub: 'PENANG · MALAYSIA', brandColor: '#002B49', emblemType: 'shield-cross', isSerif: true },
  { name: 'University of Malaya', countryCode: 'MY', countryName: 'Malaysia', displayMain: 'MALAYA', displaySub: 'UNIVERSITI MALAYA', brandColor: '#003366', emblemType: 'shield-book', isSerif: false },
  { name: 'Universiti Kebangsaan Malaysia', countryCode: 'MY', countryName: 'Malaysia', displayMain: 'UKM', displaySub: 'NATIONAL UNIV MALAYSIA', brandColor: '#B30838', emblemType: 'crest-tree', isSerif: false },
  { name: 'Universiti Sains Malaysia', countryCode: 'MY', countryName: 'Malaysia', displayMain: 'USM', displaySub: 'UNIVERSITI SAINS MALAYSIA', brandColor: '#D9531E', emblemType: 'sunburst', isSerif: false },
  { name: 'Universiti Putra Malaysia', countryCode: 'MY', countryName: 'Malaysia', displayMain: 'UPM', displaySub: 'UNIVERSITI PUTRA MALAYSIA', brandColor: '#990000', emblemType: 'shield-book', isSerif: false },
  { name: 'Universiti Malaysia Sabah', countryCode: 'MY', countryName: 'Malaysia', displayMain: 'UMS', displaySub: 'UNIVERSITI MALAYSIA SABAH', brandColor: '#004B87', emblemType: 'crest-tree', isSerif: false },
  { name: 'Monash University Malaysia', countryCode: 'MY', countryName: 'Malaysia', displayMain: 'MONASH', displaySub: 'MALAYSIA CAMPUS', brandColor: '#006DAE', emblemType: 'shield-book', isSerif: false },
  { name: 'Lincoln University', countryCode: 'MY', countryName: 'Malaysia', displayMain: 'LINCOLN', displaySub: 'UNIVERSITY COLLEGE', brandColor: '#1D3B58', emblemType: 'shield-lion', isSerif: true },
  { name: 'Universiti Kuala Lumpur', countryCode: 'MY', countryName: 'Malaysia', displayMain: 'UniKL', displaySub: 'ROYAL COLLEGE OF MEDICINE', brandColor: '#0F2D59', emblemType: 'monogram', isSerif: false },
  { name: 'International Medical School, Management and Science University', countryCode: 'MY', countryName: 'Malaysia', displayMain: 'MSU', displaySub: 'MEDICAL SCHOOL', brandColor: '#7B1113', emblemType: 'shield-cross', isSerif: false },
  { name: 'Widad University College', countryCode: 'MY', countryName: 'Malaysia', displayMain: 'WIDAD', displaySub: 'UNIVERSITY COLLEGE', brandColor: '#1B365D', emblemType: 'shield-book', isSerif: false },
  { name: 'University of Malta', countryCode: 'MT', countryName: 'Malta', displayMain: 'MALTA', displaySub: 'L-UNIVERSITÀ TA\' MALTA', brandColor: '#8A1538', emblemType: 'shield-lion', isSerif: true },
  { name: 'Queen Mary University of London (QMUL) – Malta Campus', countryCode: 'MT', countryName: 'Malta', displayMain: 'QMUL', displaySub: 'MALTA CAMPUS', brandColor: '#00205B', emblemType: 'shield-lion', isSerif: false },
  { name: 'University of Auckland', countryCode: 'NZ', countryName: 'New Zealand', displayMain: 'AUCKLAND', displaySub: 'FACULTY OF MEDICAL SCIENCES', brandColor: '#00467F', emblemType: 'shield-lion', isSerif: true },
  { name: 'University of Otago', countryCode: 'NZ', countryName: 'New Zealand', displayMain: 'OTAGO', displaySub: 'NEW ZEALAND · EST. 1869', brandColor: '#B8860B', emblemType: 'shield-lion', isSerif: true },
  { name: 'Jagiellonian University', countryCode: 'PL', countryName: 'Poland', displayMain: 'JAGIELLONIAN', displaySub: 'COLLEGIUM MEDICUM', brandColor: '#8A1538', emblemType: 'shield-lion', isSerif: true },
  { name: 'Medical University of Gdańsk', countryCode: 'PL', countryName: 'Poland', displayMain: 'GDAŃSK', displaySub: 'MEDICAL UNIVERSITY', brandColor: '#003A70', emblemType: 'shield-cross', isSerif: false },
  { name: 'Medical University of Łódź', countryCode: 'PL', countryName: 'Poland', displayMain: 'ŁÓDŹ', displaySub: 'MEDICAL UNIVERSITY', brandColor: '#A6192E', emblemType: 'shield-cross', isSerif: false },
  { name: 'Medical University of Lublin', countryCode: 'PL', countryName: 'Poland', displayMain: 'LUBLIN', displaySub: 'MEDICAL UNIVERSITY', brandColor: '#004B87', emblemType: 'shield-cross', isSerif: false },
  { name: 'Medical University of Silesia', countryCode: 'PL', countryName: 'Poland', displayMain: 'SILESIA', displaySub: 'MEDICAL UNIVERSITY', brandColor: '#1F3A60', emblemType: 'shield-cross', isSerif: false },
  { name: 'Medical University of Warsaw', countryCode: 'PL', countryName: 'Poland', displayMain: 'WARSAW', displaySub: 'MEDICAL UNIVERSITY', brandColor: '#8B1E3F', emblemType: 'shield-cross', isSerif: false },
  { name: 'Nicolaus Copernicus University (Collegium Medicum)', countryCode: 'PL', countryName: 'Poland', displayMain: 'COPERNICUS', displaySub: 'COLLEGIUM MEDICUM', brandColor: '#002B49', emblemType: 'sunburst', isSerif: true },
  { name: 'Pomeranian Medical University (Szczecin)', countryCode: 'PL', countryName: 'Poland', displayMain: 'POMERANIAN', displaySub: 'MEDICAL UNIVERSITY', brandColor: '#12416E', emblemType: 'shield-cross', isSerif: false },
  { name: 'Poznan University of Medical Sciences', countryCode: 'PL', countryName: 'Poland', displayMain: 'POZNAŃ', displaySub: 'MEDICAL SCIENCES', brandColor: '#0F2D59', emblemType: 'shield-cross', isSerif: false },
  { name: 'University of Warmia and Mazury', countryCode: 'PL', countryName: 'Poland', displayMain: 'WARMIA & MAZURY', displaySub: 'FACULTY OF MEDICINE', brandColor: '#006341', emblemType: 'crest-tree', isSerif: false },
  { name: 'Wrocław Medical University', countryCode: 'PL', countryName: 'Poland', displayMain: 'WROCŁAW', displaySub: 'MEDICAL UNIVERSITY', brandColor: '#800020', emblemType: 'shield-cross', isSerif: false },
  { name: 'Carol Davila University of Medicine', countryCode: 'RO', countryName: 'Romania', displayMain: 'CAROL DAVILA', displaySub: 'MEDICINE & PHARMACY', brandColor: '#1A365D', emblemType: 'shield-cross', isSerif: true },
  { name: 'Dunărea de Jos University of Galați', countryCode: 'RO', countryName: 'Romania', displayMain: 'DUNĂREA DE JOS', displaySub: 'FACULTY OF MEDICINE', brandColor: '#005A9C', emblemType: 'crest-tree', isSerif: false },
  { name: 'George Emil Palade University (Târgu Mureș)', countryCode: 'RO', countryName: 'Romania', displayMain: 'G.E. PALADE', displaySub: 'MEDICINE & TECHNOLOGY', brandColor: '#77002E', emblemType: 'shield-cross', isSerif: true },
  { name: 'Grigore T. Popa University of Medicine (Iași)', countryCode: 'RO', countryName: 'Romania', displayMain: 'GR. T. POPA', displaySub: 'MEDICINE IAȘI', brandColor: '#8A1538', emblemType: 'shield-cross', isSerif: true },
  { name: 'Iuliu Hațieganu University of Medicine (Cluj-Napoca)', countryCode: 'RO', countryName: 'Romania', displayMain: 'IULIU HAȚIEGANU', displaySub: 'MEDICINE CLUJ-NAPOCA', brandColor: '#1E398B', emblemType: 'shield-cross', isSerif: true },
  { name: 'Lucian Blaga University of Sibiu', countryCode: 'RO', countryName: 'Romania', displayMain: 'LUCIAN BLAGA', displaySub: 'UNIVERSITY SIBIU', brandColor: '#003B71', emblemType: 'portico', isSerif: true },
  { name: 'Ovidius University of Constanța', countryCode: 'RO', countryName: 'Romania', displayMain: 'OVIDIUS', displaySub: 'FACULTY OF MEDICINE', brandColor: '#0C2340', emblemType: 'sunburst', isSerif: false },
  { name: 'University of Medicine & Pharmacy Craiova', countryCode: 'RO', countryName: 'Romania', displayMain: 'UMF CRAIOVA', displaySub: 'MEDICINE & PHARMACY', brandColor: '#224075', emblemType: 'shield-cross', isSerif: false },
  { name: 'Vasile Goldiș Western University (Arad)', countryCode: 'RO', countryName: 'Romania', displayMain: 'VASILE GOLDIȘ', displaySub: 'WESTERN UNIVERSITY', brandColor: '#13355C', emblemType: 'shield-book', isSerif: true },
  { name: 'Victor Babeș University of Medicine (Timișoara)', countryCode: 'RO', countryName: 'Romania', displayMain: 'VICTOR BABEȘ', displaySub: 'TIMIȘOARA MEDICINE', brandColor: '#800020', emblemType: 'shield-cross', isSerif: true },
  { name: 'Comenius University, Bratislava', countryCode: 'SK', countryName: 'Slovakia', displayMain: 'COMENIUS', displaySub: 'BRATISLAVA · EST. 1919', brandColor: '#8B1E3F', emblemType: 'portico', isSerif: true },
  { name: 'Jessenius Faculty of Medicine (Comenius University, Martin)', countryCode: 'SK', countryName: 'Slovakia', displayMain: 'JESSENIUS', displaySub: 'FACULTY OF MEDICINE', brandColor: '#004280', emblemType: 'shield-cross', isSerif: true },
  { name: 'Pavol Jozef Šafárik University, Košice', countryCode: 'SK', countryName: 'Slovakia', displayMain: 'P.J. ŠAFÁRIK', displaySub: 'FACULTY OF MEDICINE', brandColor: '#1D3B58', emblemType: 'portico', isSerif: true },
  { name: 'Slovak Medical University, Bratislava', countryCode: 'SK', countryName: 'Slovakia', displayMain: 'SZU BRATISLAVA', displaySub: 'MEDICAL UNIVERSITY', brandColor: '#003366', emblemType: 'shield-cross', isSerif: false },
  { name: 'Brunel University London', countryCode: 'GB', countryName: 'United Kingdom', displayMain: 'Brunel', displaySub: 'UNIVERSITY LONDON', brandColor: '#003865', emblemType: 'sunburst', isSerif: false },
  { name: 'King’s College London', countryCode: 'GB', countryName: 'United Kingdom', displayMain: 'King’s College', displaySub: 'LONDON', brandColor: '#B30838', emblemType: 'shield-lion', isSerif: true },
  { name: 'Queen Mary University of London', countryCode: 'GB', countryName: 'United Kingdom', displayMain: 'Queen Mary', displaySub: 'UNIVERSITY OF LONDON', brandColor: '#00205B', emblemType: 'shield-lion', isSerif: false },
  { name: 'University College London', countryCode: 'GB', countryName: 'United Kingdom', displayMain: 'UCL', displaySub: 'LONDON', brandColor: '#002855', emblemType: 'portico', isSerif: false },
  { name: 'University of Buckingham', countryCode: 'GB', countryName: 'United Kingdom', displayMain: 'BUCKINGHAM', displaySub: 'SCHOOL OF MEDICINE', brandColor: '#1B365D', emblemType: 'shield-lion', isSerif: true },
  { name: 'University of Lancashire', countryCode: 'GB', countryName: 'United Kingdom', displayMain: 'UCLan', displaySub: 'CENTRAL LANCASHIRE', brandColor: '#C8102E', emblemType: 'monogram', isSerif: false },
  { name: 'University of Edinburgh', countryCode: 'GB', countryName: 'United Kingdom', displayMain: 'EDINBURGH', displaySub: 'THE UNIVERSITY OF EDINBURGH', brandColor: '#002F6C', emblemType: 'shield-lion', isSerif: true },
  { name: 'University of Glasgow', countryCode: 'GB', countryName: 'United Kingdom', displayMain: 'GLASGOW', displaySub: 'UNIVERSITY OF GLASGOW', brandColor: '#002855', emblemType: 'shield-lion', isSerif: true },
  { name: 'University of Hertfordshire', countryCode: 'GB', countryName: 'United Kingdom', displayMain: 'HERTFORDSHIRE', displaySub: 'UNIVERSITY', brandColor: '#500778', emblemType: 'sunburst', isSerif: false },
  { name: 'University of Leicester', countryCode: 'GB', countryName: 'United Kingdom', displayMain: 'LEICESTER', displaySub: 'UNIVERSITY OF LEICESTER', brandColor: '#C8102E', emblemType: 'shield-book', isSerif: true },
  { name: 'University of Manchester', countryCode: 'GB', countryName: 'United Kingdom', displayMain: 'MANCHESTER', displaySub: 'THE UNIVERSITY · 1824', brandColor: '#660099', emblemType: 'shield-lion', isSerif: false },
  { name: 'University of Sheffield', countryCode: 'GB', countryName: 'United Kingdom', displayMain: 'SHEFFIELD', displaySub: 'THE UNIVERSITY OF SHEFFIELD', brandColor: '#00205B', emblemType: 'shield-lion', isSerif: true },
  { name: 'University of East Anglia', countryCode: 'GB', countryName: 'United Kingdom', displayMain: 'UEA', displaySub: 'EAST ANGLIA', brandColor: '#00539B', emblemType: 'sunburst', isSerif: false },
  { name: 'Queens University Belfast', countryCode: 'GB', countryName: 'United Kingdom', displayMain: 'QUEEN’S', displaySub: 'BELFAST · EST. 1845', brandColor: '#D22630', emblemType: 'shield-lion', isSerif: true },
  { name: 'University of Southampton', countryCode: 'GB', countryName: 'United Kingdom', displayMain: 'SOUTHAMPTON', displaySub: 'FACULTY OF MEDICINE', brandColor: '#005A9C', emblemType: 'crest-tree', isSerif: false },
  { name: 'Keele University', countryCode: 'GB', countryName: 'United Kingdom', displayMain: 'Keele', displaySub: 'UNIVERSITY', brandColor: '#8A1538', emblemType: 'shield-book', isSerif: false },
  { name: 'University of Nottingham', countryCode: 'GB', countryName: 'United Kingdom', displayMain: 'NOTTINGHAM', displaySub: 'UNIVERSITY OF NOTTINGHAM', brandColor: '#12416E', emblemType: 'shield-lion', isSerif: true },
  { name: 'City St George\'s University London', countryCode: 'GB', countryName: 'United Kingdom', displayMain: 'ST GEORGE’S', displaySub: 'UNIVERSITY OF LONDON', brandColor: '#990000', emblemType: 'shield-cross', isSerif: true },
  { name: 'University of Birmingham', countryCode: 'GB', countryName: 'United Kingdom', displayMain: 'BIRMINGHAM', displaySub: 'UNIVERSITY OF BIRMINGHAM', brandColor: '#002B49', emblemType: 'shield-lion', isSerif: true },
  { name: 'University of Aberdeen', countryCode: 'GB', countryName: 'United Kingdom', displayMain: 'ABERDEEN', displaySub: 'ESTABLISHED 1495', brandColor: '#77002E', emblemType: 'shield-lion', isSerif: true },
  { name: 'University of Exeter', countryCode: 'GB', countryName: 'United Kingdom', displayMain: 'EXETER', displaySub: 'COLLEGE OF MEDICINE', brandColor: '#003B71', emblemType: 'shield-lion', isSerif: true },
  { name: 'University of Bristol', countryCode: 'GB', countryName: 'United Kingdom', displayMain: 'BRISTOL', displaySub: 'UNIVERSITY OF BRISTOL', brandColor: '#B30838', emblemType: 'sunburst', isSerif: true },
  { name: 'University of Leeds', countryCode: 'GB', countryName: 'United Kingdom', displayMain: 'LEEDS', displaySub: 'UNIVERSITY OF LEEDS', brandColor: '#004B87', emblemType: 'portico', isSerif: false },
  { name: 'University of Liverpool', countryCode: 'GB', countryName: 'United Kingdom', displayMain: 'LIVERPOOL', displaySub: 'UNIVERSITY OF LIVERPOOL', brandColor: '#00205B', emblemType: 'shield-lion', isSerif: true },
  { name: 'Cardiff University', countryCode: 'GB', countryName: 'United Kingdom', displayMain: 'CARDIFF', displaySub: 'PRIFYSGOL CAERDYDD', brandColor: '#C8102E', emblemType: 'shield-lion', isSerif: false },
  { name: 'University of Dundee', countryCode: 'GB', countryName: 'United Kingdom', displayMain: 'DUNDEE', displaySub: 'SCHOOL OF MEDICINE', brandColor: '#004B32', emblemType: 'crest-tree', isSerif: false },
  { name: 'University of St Andrews', countryCode: 'GB', countryName: 'United Kingdom', displayMain: 'ST ANDREWS', displaySub: 'UNIVERSITY · EST. 1413', brandColor: '#002855', emblemType: 'shield-lion', isSerif: true },
  { name: 'University of Plymouth', countryCode: 'GB', countryName: 'United Kingdom', displayMain: 'PLYMOUTH', displaySub: 'FACULTY OF HEALTH', brandColor: '#13355C', emblemType: 'crest-tree', isSerif: false },
  { name: 'Aston University', countryCode: 'GB', countryName: 'United Kingdom', displayMain: 'ASTON', displaySub: 'MEDICAL SCHOOL', brandColor: '#660099', emblemType: 'monogram', isSerif: false },
  { name: 'Lancaster University', countryCode: 'GB', countryName: 'United Kingdom', displayMain: 'Lancaster', displaySub: 'UNIVERSITY', brandColor: '#B30838', emblemType: 'shield-lion', isSerif: true },
  { name: 'Swansea University', countryCode: 'GB', countryName: 'United Kingdom', displayMain: 'SWANSEA', displaySub: 'PRIFYSGOL ABERTAWE', brandColor: '#003366', emblemType: 'shield-lion', isSerif: true },
  { name: 'University of Warwick', countryCode: 'GB', countryName: 'United Kingdom', displayMain: 'WARWICK', displaySub: 'WARWICK MEDICAL SCHOOL', brandColor: '#800020', emblemType: 'sunburst', isSerif: false },
  { name: 'Ulster University', countryCode: 'GB', countryName: 'United Kingdom', displayMain: 'ULSTER', displaySub: 'SCHOOL OF MEDICINE', brandColor: '#005A9C', emblemType: 'sunburst', isSerif: false },
  { name: 'University of Worcester', countryCode: 'GB', countryName: 'United Kingdom', displayMain: 'WORCESTER', displaySub: 'THREE COUNTIES MED SCHOOL', brandColor: '#00467F', emblemType: 'portico', isSerif: false },
  { name: 'Hull York Medical School', countryCode: 'GB', countryName: 'United Kingdom', displayMain: 'HULL YORK', displaySub: 'MEDICAL SCHOOL', brandColor: '#0C2340', emblemType: 'shield-cross', isSerif: true },
  { name: 'University of Kent', countryCode: 'GB', countryName: 'United Kingdom', displayMain: 'KENT', displaySub: 'KMMS MEDICAL SCHOOL', brandColor: '#1B365D', emblemType: 'shield-lion', isSerif: true },
  { name: 'University of Chester', countryCode: 'GB', countryName: 'United Kingdom', displayMain: 'CHESTER', displaySub: 'CHESTER MEDICAL SCHOOL', brandColor: '#1D3B58', emblemType: 'portico', isSerif: true },
  { name: 'St Mary\'s University, Twickenham', countryCode: 'GB', countryName: 'United Kingdom', displayMain: 'ST MARY’S', displaySub: 'TWICKENHAM LONDON', brandColor: '#002F6C', emblemType: 'shield-lion', isSerif: true },
];

export const ROW_1_UNIVERSITIES: readonly PartnerUniversity[] = ALL_PARTNER_UNIVERSITIES.filter((_, idx) => idx % 4 === 0);
export const ROW_2_UNIVERSITIES: readonly PartnerUniversity[] = ALL_PARTNER_UNIVERSITIES.filter((_, idx) => idx % 4 === 1);
export const ROW_3_UNIVERSITIES: readonly PartnerUniversity[] = ALL_PARTNER_UNIVERSITIES.filter((_, idx) => idx % 4 === 2);
export const ROW_4_UNIVERSITIES: readonly PartnerUniversity[] = ALL_PARTNER_UNIVERSITIES.filter((_, idx) => idx % 4 === 3);

@Component({
  selector: 'app-university-partners-ticker',
  imports: [],
  templateUrl: './university-partners-ticker.html',
  styleUrl: './university-partners-ticker.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UniversityPartnersTicker {
  readonly allPartners = ALL_PARTNER_UNIVERSITIES;

  // Duplicated arrays ensure perfectly seamless, gapless 60fps translation loops
  readonly row1 = [...ROW_1_UNIVERSITIES, ...ROW_1_UNIVERSITIES];
  readonly row2 = [...ROW_2_UNIVERSITIES, ...ROW_2_UNIVERSITIES];
  readonly row3 = [...ROW_3_UNIVERSITIES, ...ROW_3_UNIVERSITIES];
  readonly row4 = [...ROW_4_UNIVERSITIES, ...ROW_4_UNIVERSITIES];
}
