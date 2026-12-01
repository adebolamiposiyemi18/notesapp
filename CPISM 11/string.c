#include<stdio.h>
#include<string.h>

#include<stdbool.h>

int main () {

//char userName[20];
//printf("enter your name\n");
//fgets(userName,sizeof (userName), stdin);
//
//printf("welcome %s", userName);


//char age[20];
//printf("enter your age\n");
//fgets(age,sizeof(age),stdin);
//
//printf("%zu",strlen(age));


//
//char age{} = "sixteen";
//char otherAge[10];
//printf("%zu",strlen(age));
//
//strcpy(otherAge,age);
//printf("%s",otherAge);


//char firstName[30] = "adebolanle";
//char secondName[20] = "adeyemi";
//
//
//strcat(firstName, secondName);
//printf("%s",firstName)
//
//
//if(strcmp(firstName,secondName) == 0){
//
//  printf("the variables are the same");
//}
//else{
//   printf("the variables are not the same");
//
//
//}

char help[40]= "i want to go home";

if(strstr(help,"home")!=0){

 printf("word found");

}
else{
    printf("word not found");
}





return 0;
}
