(function(root){'use strict';
// General term of individually authored works. Country options include territories.
// Primary means a linked statute/authority was consulted; secondary means an indicative comparison only.
// No values are inferred from treaty membership.
const list=[["AF","Afghanistan"],["AX","Åland Islands"],["AL","Albania"],["DZ","Algeria"],["AS","American Samoa"],["AD","Andorra"],["AO","Angola"],["AI","Anguilla"],["AQ","Antarctica"],["AG","Antigua & Barbuda"],["AR","Argentina"],["AM","Armenia"],["AW","Aruba"],["AU","Australia"],["AT","Austria"],["AZ","Azerbaijan"],["BS","Bahamas"],["BH","Bahrain"],["BD","Bangladesh"],["BB","Barbados"],["BY","Belarus"],["BE","Belgium"],["BZ","Belize"],["BJ","Benin"],["BM","Bermuda"],["BT","Bhutan"],["BO","Bolivia"],["BA","Bosnia & Herzegovina"],["BW","Botswana"],["BV","Bouvet Island"],["BR","Brazil"],["IO","British Indian Ocean Territory"],["VG","British Virgin Islands"],["BN","Brunei"],["BG","Bulgaria"],["BF","Burkina Faso"],["BI","Burundi"],["KH","Cambodia"],["CM","Cameroon"],["CA","Canada"],["CV","Cape Verde"],["BQ","Caribbean Netherlands"],["KY","Cayman Islands"],["CF","Central African Republic"],["TD","Chad"],["CL","Chile"],["CN","China"],["CX","Christmas Island"],["CC","Cocos (Keeling) Islands"],["CO","Colombia"],["KM","Comoros"],["CG","Congo - Brazzaville"],["CD","Congo - Kinshasa"],["CK","Cook Islands"],["CR","Costa Rica"],["CI","Côte d’Ivoire"],["HR","Croatia"],["CU","Cuba"],["CW","Curaçao"],["CY","Cyprus"],["CZ","Czechia"],["DK","Denmark"],["DJ","Djibouti"],["DM","Dominica"],["DO","Dominican Republic"],["EC","Ecuador"],["EG","Egypt"],["SV","El Salvador"],["GQ","Equatorial Guinea"],["ER","Eritrea"],["EE","Estonia"],["SZ","Eswatini"],["ET","Ethiopia"],["FK","Falkland Islands (Islas Malvinas)"],["FO","Faroe Islands"],["FJ","Fiji"],["FI","Finland"],["FR","France"],["GF","French Guiana"],["PF","French Polynesia"],["TF","French Southern Territories"],["GA","Gabon"],["GM","Gambia"],["GE","Georgia"],["DE","Germany"],["GH","Ghana"],["GI","Gibraltar"],["GR","Greece"],["GL","Greenland"],["GD","Grenada"],["GP","Guadeloupe"],["GU","Guam"],["GT","Guatemala"],["GG","Guernsey"],["GN","Guinea"],["GW","Guinea-Bissau"],["GY","Guyana"],["HT","Haiti"],["HM","Heard & McDonald Islands"],["HN","Honduras"],["HK","Hong Kong"],["HU","Hungary"],["IS","Iceland"],["IN","India"],["ID","Indonesia"],["IR","Iran"],["IQ","Iraq"],["IE","Ireland"],["IM","Isle of Man"],["IL","Israel"],["IT","Italy"],["JM","Jamaica"],["JP","Japan"],["JE","Jersey"],["JO","Jordan"],["KZ","Kazakhstan"],["KE","Kenya"],["KI","Kiribati"],["XK","Kosovo"],["KW","Kuwait"],["KG","Kyrgyzstan"],["LA","Laos"],["LV","Latvia"],["LB","Lebanon"],["LS","Lesotho"],["LR","Liberia"],["LY","Libya"],["LI","Liechtenstein"],["LT","Lithuania"],["LU","Luxembourg"],["MO","Macao"],["MG","Madagascar"],["MW","Malawi"],["MY","Malaysia"],["MV","Maldives"],["ML","Mali"],["MT","Malta"],["MH","Marshall Islands"],["MQ","Martinique"],["MR","Mauritania"],["MU","Mauritius"],["YT","Mayotte"],["MX","Mexico"],["FM","Micronesia"],["MD","Moldova"],["MC","Monaco"],["MN","Mongolia"],["ME","Montenegro"],["MS","Montserrat"],["MA","Morocco"],["MZ","Mozambique"],["MM","Myanmar (Burma)"],["NA","Namibia"],["NR","Nauru"],["NP","Nepal"],["NL","Netherlands"],["NC","New Caledonia"],["NZ","New Zealand"],["NI","Nicaragua"],["NE","Niger"],["NG","Nigeria"],["NU","Niue"],["NF","Norfolk Island"],["KP","North Korea"],["MK","North Macedonia"],["MP","Northern Mariana Islands"],["NO","Norway"],["OM","Oman"],["PK","Pakistan"],["PW","Palau"],["PS","Palestine"],["PA","Panama"],["PG","Papua New Guinea"],["PY","Paraguay"],["PE","Peru"],["PH","Philippines"],["PN","Pitcairn Islands"],["PL","Poland"],["PT","Portugal"],["PR","Puerto Rico"],["QA","Qatar"],["RE","Réunion"],["RO","Romania"],["RU","Russia"],["RW","Rwanda"],["WS","Samoa"],["SM","San Marino"],["ST","São Tomé & Príncipe"],["SA","Saudi Arabia"],["SN","Senegal"],["RS","Serbia"],["SC","Seychelles"],["SL","Sierra Leone"],["SG","Singapore"],["SX","Sint Maarten"],["SK","Slovakia"],["SI","Slovenia"],["SB","Solomon Islands"],["SO","Somalia"],["ZA","South Africa"],["GS","South Georgia & South Sandwich Islands"],["KR","South Korea"],["SS","South Sudan"],["ES","Spain"],["LK","Sri Lanka"],["BL","St. Barthélemy"],["SH","St. Helena"],["KN","St. Kitts & Nevis"],["LC","St. Lucia"],["MF","St. Martin"],["PM","St. Pierre & Miquelon"],["VC","St. Vincent & Grenadines"],["SD","Sudan"],["SR","Suriname"],["SJ","Svalbard & Jan Mayen"],["SE","Sweden"],["CH","Switzerland"],["SY","Syria"],["TW","Taiwan"],["TJ","Tajikistan"],["TZ","Tanzania"],["TH","Thailand"],["TL","Timor-Leste"],["TG","Togo"],["TK","Tokelau"],["TO","Tonga"],["TT","Trinidad & Tobago"],["TN","Tunisia"],["TR","Türkiye"],["TM","Turkmenistan"],["TC","Turks & Caicos Islands"],["TV","Tuvalu"],["UM","U.S. Outlying Islands"],["VI","U.S. Virgin Islands"],["UG","Uganda"],["UA","Ukraine"],["AE","United Arab Emirates"],["GB","United Kingdom"],["US","United States"],["UY","Uruguay"],["UZ","Uzbekistan"],["VU","Vanuatu"],["VA","Vatican City"],["VE","Venezuela"],["VN","Vietnam"],["WF","Wallis & Futuna"],["EH","Western Sahara"],["YE","Yemen"],["ZM","Zambia"],["ZW","Zimbabwe"]];
const rules={"AO": [70, "https://commons.wikimedia.org/wiki/Commons%3ACRT/Angola", false], "CF": [50, "https://commons.wikimedia.org/wiki/Commons%3ACopyright_rules_by_territory/Central_African_Republic/en", false], "TD": [70, "https://commons.wikimedia.org/wiki/Commons%3ACopyright_rules_by_territory/Chad", false], "KM": [50, "https://commons.wikimedia.org/wiki/Commons%3ACopyright_rules_by_territory/Comoros/en", false], "GA": [50, "https://commons.wikimedia.org/wiki/Commons%3AFOP_Gabon", false], "GN": [70, "https://commons.wikimedia.org/wiki/Commons%3ACopyright_rules_by_territory/Guinea", false], "GW": [50, "https://commons.wikimedia.org/wiki/Commons%3ACopyright_rules_by_territory/Guinea-Bissau/en", false], "HT": [60, "https://commons.wikimedia.org/wiki/Commons%3AFOP_Haiti", false], "XK": [70, "https://commons.wikimedia.org/wiki/Commons%3ACopyright_rules_by_territory/Consolidated_list_Southern_Europe/en", false], "SS": [50, "https://commons.wikimedia.org/wiki/Commons%3ACopyright_rules_by_territory/South_Sudan/en", false], "TG": [50, "https://commons.wikimedia.org/wiki/Commons%3ACopyright_rules_by_territory/Togo/en", false], "IM": [70, "https://commons.wikimedia.org/wiki/Commons%3ACopyright_rules_by_territory/Isle_of_Man", false], "JE": [70, "https://commons.wikimedia.org/wiki/Commons%3ACopyright_rules_by_territory/Jersey/en", false], "RU": [70, "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country", false],"AE":[50,"https://uaelegislation.gov.ae/en/legislations/1534/download",true],"KW":[50,"https://nlk.gov.kw/Upload/Bibligra/Binder1%281%291102021104047AM.pdf",true],"RW":[50,"https://org.rdb.rw/wp-content/uploads/2024/09/official-gazette-IP-2024-1.pdf",true],"TL":[50,"https://www.wto.org/english/thewto_e/acc_e/tls_e/wtacctls27_leg_3.pdf",true],
 "AF": [
  50,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "AL": [
  70,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "DZ": [
  50,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "AD": [
  70,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "AI": [
  50,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "AG": [
  50,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "AR": [
  70,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "AM": [
  70,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "AW": [
  50,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "AU": [
  70,
  "https://www.ag.gov.au/rights-and-protections/copyright/copyright-basics",
  true
 ],
 "AT": [
  70,
  "https://eur-lex.europa.eu/legal-content/EN/LSU/?uri=celex%3A32006L0116",
  true
 ],
 "AZ": [
  70,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "BH": [
  50,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "BD": [
  60,
  "https://bdlaws.minlaw.gov.bd/act-1452/section-52648.html?lang=bn",
  true
 ],
 "BB": [
  50,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "BY": [
  50,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "BE": [
  70,
  "https://eur-lex.europa.eu/legal-content/EN/LSU/?uri=celex%3A32006L0116",
  true
 ],
 "BZ": [
  50,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "BJ": [
  50,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "BM": [
  50,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "BT": [
  50,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "BO": [
  50,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "BA": [
  70,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "BR": [
  70,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "IO": [
  70,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "VG": [
  70,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "BN": [
  50,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "BG": [
  70,
  "https://eur-lex.europa.eu/legal-content/EN/LSU/?uri=celex%3A32006L0116",
  true
 ],
 "BF": [
  70,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "BI": [
  50,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "KH": [
  50,
  "https://www.wipo.int/wipolex/en/legislation/details/5782",
  true
 ],
 "CM": [
  50,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "CA": [
  70,
  "https://laws-lois.justice.gc.ca/eng/acts/C-42/section-6.html",
  true
 ],
 "CV": [
  50,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "KY": [
  70,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "CL": [
  70,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "CN": [
  50,
  "https://www.wipo.int/wipolex/en/legislation/details/21065",
  true
 ],
 "CO": [
  80,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "CD": [
  50,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "CG": [
  50,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "CR": [
  70,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "CI": [
  70,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "HR": [
  70,
  "https://eur-lex.europa.eu/legal-content/EN/LSU/?uri=celex%3A32006L0116",
  true
 ],
 "CU": [
  50,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "CW": [
  50,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "CY": [
  70,
  "https://eur-lex.europa.eu/legal-content/EN/LSU/?uri=celex%3A32006L0116",
  true
 ],
 "CZ": [
  70,
  "https://eur-lex.europa.eu/legal-content/EN/LSU/?uri=celex%3A32006L0116",
  true
 ],
 "DK": [
  70,
  "https://eur-lex.europa.eu/legal-content/EN/LSU/?uri=celex%3A32006L0116",
  true
 ],
 "DJ": [
  50,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "DM": [
  70,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "DO": [
  70,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "EC": [
  70,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "EG": [
  50,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "SV": [
  70,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "EE": [
  70,
  "https://eur-lex.europa.eu/legal-content/EN/LSU/?uri=celex%3A32006L0116",
  true
 ],
 "SZ": [
  50,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "ET": [
  50,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "FJ": [
  50,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "FI": [
  70,
  "https://eur-lex.europa.eu/legal-content/EN/LSU/?uri=celex%3A32006L0116",
  true
 ],
 "FR": [
  70,
  "https://eur-lex.europa.eu/legal-content/EN/LSU/?uri=celex%3A32006L0116",
  true
 ],
 "GM": [
  50,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "GE": [
  70,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "DE": [
  70,
  "https://eur-lex.europa.eu/legal-content/EN/LSU/?uri=celex%3A32006L0116",
  true
 ],
 "GH": [
  70,
  "https://www.wipo.int/wipolex/en/legislation/details/1789",
  true
 ],
 "GY": [
  50,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "HN": [
  75,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "HU": [
  70,
  "https://eur-lex.europa.eu/legal-content/EN/LSU/?uri=celex%3A32006L0116",
  true
 ],
 "IS": [
  70,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "ID": [
  70,
  "https://www.wipo.int/wipolex/en/legislation/details/15600",
  true
 ],
 "IR": [
  50,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "IQ": [
  50,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "IE": [
  70,
  "https://eur-lex.europa.eu/legal-content/EN/LSU/?uri=celex%3A32006L0116",
  true
 ],
 "IL": [
  70,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "IT": [
  70,
  "https://eur-lex.europa.eu/legal-content/EN/LSU/?uri=celex%3A32006L0116",
  true
 ],
 "JM": [
  95,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "JP": [
  70,
  "https://www.bunka.go.jp/english/policy/copyright/system/",
  true
 ],
 "JO": [
  50,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "KZ": [
  50,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "KE": [
  50,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "KI": [
  50,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "KP": [
  50,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "KR": [
  70,
  "https://www.wipo.int/wipolex/en/legislation/details/13632",
  true
 ],
 "KG": [
  50,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "LA": [
  50,
  "https://www.wipo.int/wipolex/en/legislation/details/22624",
  true
 ],
 "LV": [
  70,
  "https://eur-lex.europa.eu/legal-content/EN/LSU/?uri=celex%3A32006L0116",
  true
 ],
 "LB": [
  50,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "LS": [
  50,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "LR": [
  50,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "LI": [
  70,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "LT": [
  70,
  "https://eur-lex.europa.eu/legal-content/EN/LSU/?uri=celex%3A32006L0116",
  true
 ],
 "LU": [
  70,
  "https://eur-lex.europa.eu/legal-content/EN/LSU/?uri=celex%3A32006L0116",
  true
 ],
 "MO": [
  50,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "MG": [
  70,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "MW": [
  50,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "MV": [
  50,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "ML": [
  50,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "MT": [
  70,
  "https://eur-lex.europa.eu/legal-content/EN/LSU/?uri=celex%3A32006L0116",
  true
 ],
 "MU": [
  50,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "MX": [
  100,
  "https://www.wipo.int/wipolex/en/legislation/details/19901",
  true
 ],
 "FM": [
  50,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "MD": [
  70,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "MC": [
  50,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "MN": [
  50,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "ME": [
  70,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "MA": [
  50,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "MZ": [
  70,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "NA": [
  50,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "NR": [
  50,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "NP": [
  50,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "NL": [
  70,
  "https://eur-lex.europa.eu/legal-content/EN/LSU/?uri=celex%3A32006L0116",
  true
 ],
 "BQ": [
  50,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "NZ": [
  50,
  "https://www.iponz.govt.nz/get-ip/copyright/duration/",
  true
 ],
 "NI": [
  70,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "NE": [
  50,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "NG": [
  70,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "MK": [
  70,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "NO": [
  70,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "OM": [
  70,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "PK": [
  50,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "PW": [
  50,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "PA": [
  70,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "PG": [
  50,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "PY": [
  70,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "PE": [
  70,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "PH": [
  50,
  "https://www.ipophil.gov.ph/copyright/",
  true
 ],
 "PL": [
  70,
  "https://eur-lex.europa.eu/legal-content/EN/LSU/?uri=celex%3A32006L0116",
  true
 ],
 "PT": [
  70,
  "https://eur-lex.europa.eu/legal-content/EN/LSU/?uri=celex%3A32006L0116",
  true
 ],
 "QA": [
  50,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "RO": [
  70,
  "https://eur-lex.europa.eu/legal-content/EN/LSU/?uri=celex%3A32006L0116",
  true
 ],
 "SH": [
  50,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "KN": [
  50,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "LC": [
  50,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "VC": [
  75,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "WS": [
  75,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "SM": [
  50,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "ST": [
  70,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "SA": [
  50,
  "https://www.wipo.int/wipolex/en/legislation/details/19412",
  true
 ],
 "SN": [
  70,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "SC": [
  50,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "SL": [
  50,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "SG": [
  70,
  "https://sso.agc.gov.sg/Act/CA2021?ProvIds=P13-",
  true
 ],
 "SX": [
  50,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "SK": [
  70,
  "https://eur-lex.europa.eu/legal-content/EN/LSU/?uri=celex%3A32006L0116",
  true
 ],
 "SI": [
  70,
  "https://eur-lex.europa.eu/legal-content/EN/LSU/?uri=celex%3A32006L0116",
  true
 ],
 "SB": [
  50,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "ZA": [
  50,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "ES": [
  70,
  "https://eur-lex.europa.eu/legal-content/EN/LSU/?uri=celex%3A32006L0116",
  true
 ],
 "LK": [
  70,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "SD": [
  50,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "SE": [
  70,
  "https://eur-lex.europa.eu/legal-content/EN/LSU/?uri=celex%3A32006L0116",
  true
 ],
 "CH": [
  70,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "SY": [
  50,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "TW": [
  50,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "TZ": [
  50,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "TR": [
  70,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "TM": [
  50,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "TV": [
  50,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "UG": [
  50,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "UA": [
  70,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "GB": [
  70,
  "https://www.legislation.gov.uk/ukpga/1988/48/section/12",
  true
 ],
 "UY": [
  70,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "UZ": [
  70,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "VU": [
  50,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "VA": [
  70,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "VE": [
  60,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "YE": [
  50,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "ZM": [
  50,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "ZW": [
  50,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "HK": [
  50,
  "https://www.ip.gov.hk/en/types-of-ip/copyright/duration-of-copyright/index.html",
  true
 ],
 "IN": [
  60,
  "https://copyright.gov.in/Copyright_Act_1957/chapter_v.html",
  true
 ],
 "RS": [
  70,
  "https://en.wikipedia.org/wiki/List_of_copyright_duration_by_country",
  false
 ],
 "US": [
  70,
  "https://www.copyright.gov/help/faq/faq-duration.html",
  true
 ],
 "GT": [
  75,
  "https://www.wipo.int/wipolex/en/legislation/details/16159",
  true
 ],
 "GR": [
  70,
  "https://eur-lex.europa.eu/legal-content/EN/LSU/?uri=celex%3A32006L0116",
  true
 ],
 "MY": [
  50,
  "https://www.myipo.gov.my/copyright-act/",
  true
 ],
 "TH": [
  50,
  "https://www.wipo.int/wipolex/en/legislation/details/23909",
  true
 ],
 "GD": [
  50,
  "https://www.wipo.int/wipolex/en/legislation/details/15753",
  true
 ],
 "TT": [
  50,
  "https://www.wipo.int/wipolex/en/legislation/details/6639",
  true
 ],
 "TN": [
  50,
  "https://www.wipo.int/wipolex/en/legislation/details/6161",
  true
 ],
 "TO": [
  50,
  "https://www.wipo.int/wipolex/en/legislation/details/21343",
  true
 ],
 "SR": [
  50,
  "https://www.wipo.int/wipolex/en/legislation/details/8827",
  true
 ],
 "BS": [
  70,
  "https://www.wipo.int/wipolex/en/text/215023",
  true
 ],
 "BW": [
  50,
  "https://www.wipo.int/wipolex/en/legislation/details/9583",
  true
 ],
 "MM": [
  50,
  "https://www.wipo.int/wipolex/en/legislation/details/22939",
  true
 ],
 "VN": [
  50,
  "https://www.wipo.int/wipolex/en/legislation/details/21740",
  true
 ],
 "MR": [
  70,
  "https://www.wipo.int/wipolex/en/legislation/details/19361",
  true
 ],
 "TJ": [
  50,
  "https://www.wipo.int/wipolex/en/legislation/details/23537",
  true
 ]
};
const lookup=code=>{const s=String(code||'').trim();return list.find(x=>x[0]===s.toUpperCase()||x[1].toLowerCase()===s.toLowerCase())||null};
const codeFor=c=>lookup(c)?.[0]||'';
function countryName(c,lang='en'){const row=lookup(c);if(!row)return String(c||'');try{return row[0]==='XK'?'Kosovo':new Intl.DisplayNames([lang],{type:'region'}).of(row[0])||row[1]}catch{return row[1]}}
function rule(c){const code=codeFor(c),r=rules[code];return r?{code,years:r[0],source:r[1],primary:r[2]}:null}
function estimate(v,r){
 const a=rule(v.country);if(!a||!r.year||r.year<2000||!r.section.startsWith('17(1)')||v.pub!=='before')return null;
 // The narrow automatic scope excludes specialized and historical cases.
 if(!['literary','music','art','joint'].includes(r.k))return null;
 if(r.k==='art'&&!['graphic','sculpture','collage','architecture'].includes(r.artType))return null;
 if(['RU','SS','GW','XK'].includes(a.code))return null; // eligibility / conflict or special rules require review
 if(a.code==='SA'&&r.k!=='literary')return null;
 if(a.code==='CH'&&r.k==='literary')return null; // software has a different term
 if(a.code==='US'&&(!/^\d{4}$/.test(v.foreignCreated||'')||+v.foreignCreated<1978||+v.foreignCreated>r.year))return null;
 return {...a,end:String(r.year+a.years)+'-12-31'};
}
const api={list,rule,estimate,countryName,codeFor,ruleCount:Object.keys(rules).length,primaryCount:Object.values(rules).filter(a=>a[2]).length};
if(typeof module==='object')module.exports=api;else root.CopyrightCountries=api;
})(typeof globalThis!=='undefined'?globalThis:this);

