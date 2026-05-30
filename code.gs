function myFunction() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var row = sheet.getLastRow();
  var name = sheet.getRange(row, 2).getValue();
  var email = sheet.getRange(row, 3).getValue();

  var subject = "Welcome "+name;
  var body = "Hello "+name+",\n"+"You are receiving this email becuase you submitted the form.";

  GmailApp.sendEmail(email, subject, body);
}
