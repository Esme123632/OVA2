//Creado con Ardora - www.webardora.net
//bajo licencia Attribution-NonCommercial-NoDerivatives 4.0 International (CC BY-NC-ND 4.0)
//para otros usos contacte con el autor
var serverdate; var ti_serverdate=false; var horaInicio;
var isPlayEnu=false;
function initAct(){document.getElementById("audioEnu").play();isPlayEnu=true;
  document.getElementById("audioEnu").addEventListener("ended", function(){document.getElementById("audioEnu").currentTime=0;isPlayEnu=false;});
calcMaxWidth();paintQuest();paintbGame();paintLetters();$(".bLetter").css("background",colorButton);
if (tiAval){parent.iniciaActividade()}if ((tiTime) && (tiButtonTime)){paintButtonTime();}
var data=new Date();horaInicio=String(data.getHours()).padStart(2, '0')+":"+String(data.getMinutes()).padStart(2, '0')+":"+String(data.getSeconds()).padStart(2, '0')+" h";
if (!ti_serverdate){var fecha=new Date();var diames=fecha.getDate();var mes=fecha.getMonth() +1;if (mes<10) { mes="0"+mes} var ano=fecha.getFullYear(); var data=diames+"/"+mes+"/"+ano; if (fecha.getMinutes()<10){data= data+" "+fecha.getHours() +":0"+fecha.getMinutes();} else{data= data+" "+fecha.getHours() +":"+fecha.getMinutes();} serverdate=data;}
$("#infoMenu").hide();$( document ).on( "mousemove", function( event ) {if (event.pageX> $( window ).width()-35){$("#infoMenu").show();}else{$("#infoMenu").hide();};});
$("#infoMenu").click(function() {window.open("avalia/avalia.htm","winfo");});sendMoodle("ini");
}
function paintQuest(){$("#ardoraQuest").html("");
if (audioW[indexG].localeCompare("")==0){$("#ardoraQuest").html("<p>" + questionW[indexG] + "</p>");}else{
$("#ardoraQuest").html("<img id='playSound' class='imaLeft' src='index_resources/media/' alt='Sound' align='left'>"+ "<p>" + questionW[indexG] + "</p>");
$("#playSound").bind("click", function (e) {var au="audio"+audioW[indexG];document.getElementById(au).play();});}
profG=parseInt($("#ardoraQuest").css("height").replace("px", ""));
$("#ardoraImage").html("");if (imageW[indexG].localeCompare("")!=0){$("#ardoraImage").html("<img alt='"+alterW[indexG]+"' src='"+dirMedia+imageW[indexG]+"'/>");}
profG=profG+200;
}
function randomSort(){
var iW=[];var iWL=[];for (i = 0; i < words.length; i++) {if (words[i].localeCompare("")!=0){iW.push(words[i]);iWL.push(wordsL[i]);wordsG.push("");wordsGL.push("");imageW.push("");questionW.push("");audioW.push("");}}
for (i = 0; i < iW.length; i++) {var ind = Math.floor(Math.random()*iW.length);while (wordsG[ind].localeCompare("")!=0){
ind++;if (ind==iW.length){ind=0;}}wordsGL[ind]=iWL[i];wordsG[ind]=iW[i];imageW[ind]=imaW[i];questionW[ind]=queW[i];audioW[ind]=auW[i];alterW[ind]=altW[i];}
}
function calcMaxWidth(){for (i = 0; i < wordsG.length; i++) {var actualSize=0;actualSize=$.trim(aforWords(wordsG[i])).length*(48+9);
if (actualSize>actMaxWidth){actMaxWidth=actualSize}}$("#ardoraAct").css("width",actMaxWidth+20+"px");
var canWidth=$("#ardoraAct").css("width").replace("px","");
var canHeight=$("#ardoraAct").css("height").replace("px","");$("#ardoraActCanvas").attr({"width": (parseInt(canWidth)+20).toString(),"height": canHeight});}
function checkLetter(cel){var sizeW=0;var correctL=false;for (i=0; i<$.trim(aforWords(wordsG[indexG])).length; i++) {if (fillLetter.indexOf(aforWords(wordsG[indexG]).substr(i,1))!=-1){sizeW++;}
if (aforWords(wordsG[indexG]).substr(i,1).localeCompare(cel.text())==0){correctL=true;$("#cellG"+i.toString()).append("<p>"+aforWords(wordsG[indexG]).substr(i,1)+"</p>");
$("#cellG"+i.toString()+" p").css("opacity","0");
$("#cellG"+i.toString()).css("backgroundColor",colorSele);
$("#cellG"+i.toString()+" p").not(this).animate({opacity: 1}, 1000);indexWord++;}}cel.removeClass("bLetter");cel.addClass("letterOk");
cel.unbind();if (!correctL){cel.css("borderColor",borderError);cel.css("background",colorBack);attempts++;score = score-scoreDec;
if (tiAttempts){if (attempts > attemptsMax) {$("#ardoraActCanvas").attr("aria-label",messageAttempts);showMessage("Attempts");}else {if (messageError.localeCompare("")!=0){$("#ardoraActCanvas").attr("aria-label", messageError);showMessage("Error");}}
}else {if (messageError.localeCompare("")!=0){$("#ardoraActCanvas").attr("aria-label", messageError);showMessage("Error");}}}else{if (indexWord==sizeW){attempts=0;successes++;timeAct=timeAct+timeBon;totalWord++;
if (totalWord==wordsG.length){score = score+scoreInc;$("#ardoraActCanvas").attr("aria-label",messageOk);showMessage("Ok");$("#buttonOk").remove();}else{score = score + scoreInc;
showButtonNext();}}}}
function paintLetters(){profG=profG+72; var leV=0;var toV=profG;for (i = 0; i < fillLetter.length; i++) {
$("#ardoraAct").append("<div id='let"+i.toString()+"' class='bLetter'><p>"+fillLetter[i]+"</p></div>");
$("#let"+i.toString()).css("left",leV.toString()+"px");$("#let"+i.toString()).css("top",toV.toString()+"px");
leV=leV+45;if (leV+45>actMaxWidth){leV=0;toV=toV+45;}}
var heiAct=(toV+45).toString()+"px";$("#ardoraAct").css("height",heiAct);
$(".bLetter").bind("click", function (e){checkLetter($(this));});
$(".bLetter").mouseenter(function (){$(this).css({background: colorSele,color:colorText,borderColor: colorButton});
$(this).css("backgroundColor",colorSele);
});
calcMaxWidth();
$(".bLetter").mouseleave(function () {$(this).css({background: colorButton,color: colorBack,borderColor: colorBack});});
$(".bLetter").attr("tabindex", "0");$("#ardoraActCanvas").attr("tabindex", "0");$(".bLetter").focus(function(e) {$(this).css("backgroundColor", colorSele);});$(".bLetter").blur(function(e) {$(this).css("backgroundColor", colorButton);});
$(".bLetter").keydown(function(e) {if (e.which != 9 && e.which !=37 && e.which !=39) {checkLetter($(this));};if (e.which==39) {$(this).next(".bLetter").focus();};if (e.which==37) {$(this).prev(".bLetter").focus();}});
}
function paintbGame(){profG=profG+36+9;var leV=(actMaxWidth-($.trim(aforWords(wordsG[indexG])).length-1)*(36+19))/2;
var toV=profG;for (i = 0; i < $.trim(aforWords(wordsG[indexG])).length; i++) {
if (fillLetter.indexOf(aforWords(wordsG[indexG]).substr(i,1))!=-1){$("#ardoraAct").append("<div id='cellG"+i.toString()+"' class='bGame'></div>");
$("#cellG"+i.toString()).css("left",leV.toString()+"px");$("#cellG"+i.toString()).css("top",toV.toString()+"px");}
leV=leV+55;}}
function showButtonNext() {var svg = document.getElementById("ardoraActSVG");svg.style.zIndex = 5000;svg.style.visibility = "visible";while (svg.firstChild) {svg.removeChild(svg.firstChild);};var rect = svg.getBoundingClientRect();var svgWidth = rect.width;var svgHeight = rect.height;
var bgRect = document.createElementNS("http://www.w3.org/2000/svg", "rect");bgRect.setAttribute("x", 0);bgRect.setAttribute("y", 0);bgRect.setAttribute("width", svgWidth);bgRect.setAttribute("height", svgHeight);bgRect.setAttribute("fill", colorBack);bgRect.setAttribute("opacity", "0.5");svg.appendChild(bgRect);var tempText = document.createElementNS("http://www.w3.org/2000/svg", "text");tempText.setAttribute("font-size", "14px");tempText.setAttribute("font-family", fMenssage);tempText.textContent = textBNext;svg.appendChild(tempText);var metricsW = tempText.getBBox().width;svg.removeChild(tempText);var x = svgWidth - metricsW - 50;var y = svgHeight - 14 - 40;var btnWidth = metricsW + 45;var btnHeight = 14 + 20;
var filter = document.createElementNS("http://www.w3.org/2000/svg", "filter");filter.setAttribute("id", "dropShadow");var feDropShadow = document.createElementNS("http://www.w3.org/2000/svg", "feDropShadow");feDropShadow.setAttribute("dx", "4");feDropShadow.setAttribute("dy", "4");feDropShadow.setAttribute("stdDeviation", "4");feDropShadow.setAttribute("flood-color", "black");filter.appendChild(feDropShadow);svg.appendChild(filter);var buttonRect = document.createElementNS("http://www.w3.org/2000/svg", "rect");buttonRect.setAttribute("x", x);buttonRect.setAttribute("y", y);buttonRect.setAttribute("width", btnWidth);buttonRect.setAttribute("height", btnHeight);buttonRect.setAttribute("rx", "5");buttonRect.setAttribute("ry", "5");buttonRect.setAttribute("fill", colorButton);buttonRect.setAttribute("stroke", colorSele);buttonRect.setAttribute("stroke-width", "2");buttonRect.setAttribute("filter", "url(#dropShadow)");svg.appendChild(buttonRect);
var buttonText = document.createElementNS("http://www.w3.org/2000/svg", "text");buttonText.setAttribute("x", x + 10);buttonText.setAttribute("y", y + 24);buttonText.setAttribute("fill", colorText);buttonText.setAttribute("font-size", "14px");buttonText.setAttribute("font-family", fMenssage);buttonText.textContent = textBNext;svg.appendChild(buttonText);$("#ardoraActSVG").focus();
$("#ardoraActSVG").bind("click keypress", function(e) {$("#ardoraActSVG").unbind();svg.style.zIndex = 0;svg.style.visibility = "hidden";$(".bLetter").remove();$(".bGame").remove();$(".letterOk").remove();indexWord = 0;indexG++;paintQuest();paintbGame();paintLetters();$(".bLetter").css("backgroundColor", colorButton);$(".bLetter").css("color", colorBack);$(".bLetter").attr("tabindex", "0");$("#ardoraActSVG").attr("tabindex", "0");$(".bLetter").focus(function(e) {$(this).css("backgroundColor", colorSele);});$(".bLetter").blur(function(e) {$(this).css("backgroundColor", colorButton);});$(".bLetter").keypress(function(e) {if (e.which != 9) {checkLetter($(this));}});});}
function isCorrect(){
}
function goTime(){clearInterval(timeInterval);showMessage("Time");}
function showSol(oldTypeGame){ 
for (i = 0; i < $.trim(aforWords(wordsG[indexG])).length; i++) {if (aforWords(wordsG[indexG]).substr(i, 1).localeCompare("") != 0) {
$("#cellG" + i.toString()).html("<p>" + aforWords(wordsG[indexG]).substr(i, 1) + "</p>");$("#cellG" + i.toString()+" p").css("opacity","1");}}
}
function paintBack(){}
function aforWords(input) {return decodeURIComponent(escape(window.atob( input )));}
Array.prototype.in_array=function(){ for(var j in this){ if(this[j]==arguments[0]){return true;}}return false;}
function sendMoodle(typeMessage){var activity=0;var type="ACT";var father="none";var paq_name="index";var ardora_id="index22072026152223";
var typegrade="points";var estado="exec";if (typeMessage=="ini"){hF="xx:xx";}else{var data=new Date();hF=String(data.getHours()).padStart(2, '0')+":"+String(data.getMinutes()).padStart(2, '0')+":"+String(data.getSeconds()).padStart(2, '0')+" h";if (typeMessage=="Ok"){ estado="ok"}if (typeMessage=="Time"){ estado="temp"} if (typeMessage=="Attempts" || typeMessage=="Error"){ estado="erro"}}
var path=window.location.pathname;var baseUrl="";var index = path.indexOf("/course");if (index!==-1) {baseUrl=path.substring(0, index);} else {index = path.indexOf("/pluginfile");if (index!==-1) {baseUrl=path.substring(0, index);}}
var url = baseUrl +'/mod/ardora/ardora_lib.php';
var mydata={action:"add_job",datajob:serverdate,type:type,father:father,paq_name:paq_name,ardora_id:ardora_id,activity:activity,hstart:horaInicio,hend:hF,attemps: attempts,points: score,state: estado,typegrade: typegrade};
$.ajax({url: url,method:'POST',data: mydata,success: function(data,xhr, status, error) {},
error: function(xhr, status, error) {alert("Error guardando datos: "+error);}});}
