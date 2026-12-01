#include<stdio.h>
#include<stdbool.h>
  struct Product{
   char productName[30];
   char model[20];
   int quantity;
   float price;
   char size;
void bag(struct Product a){
printf("Product name: ", &a.productName);
scanf("%s", &a.productName);

printf("Model: ", a.&model);
scanf("%s", &a.model);

printf("Quantity: ",&a.quantity);
scanf("%d",&a.quantity);

printf("Price: ",&a.price);
scanf("%3f",&a.price);

printf("Size: ",&a.size);
scanf("%c",&a.size);
}

//struct Person{
//char name[20];
//int age;
//char gender;
//bool isTall:true;
//float height;

//};
//struct Person firstPerson;
//
//strcpy(firstPerson.name, "Adebolanle");
//firstPerson.age = 10;
//firstPerson.sex = 'M';
//firstPerson.isTall = true;
//firstPerson.height = 6.5;
//
//printf  ("%d\n",firstPerson.age);

//struct Person secondPerson = {
//"Adebolanle",18,'F',true,1.67

//};
//
//printf("My name is %s,I am %d years old,My gender is %c,and I am %.2f metres tall ",
//secondPerson.name, secondPerson.age, secondPerson.gender,secondPerson.height);


//classworK

printf("============================\n");
printf("     DETAILS OF PRODUCT     \n");
printf("============================\n");



int main(){
bag struct(Product a);


}












return 0;
}
