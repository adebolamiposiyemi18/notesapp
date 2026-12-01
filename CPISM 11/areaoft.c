#include<stdio.h>

void area(float b, float h){
printf("%f",b*h*0.5) ;

}
int main() {
float b;
float h;
printf("enter the value of b\n");
scanf("%f",&b);


printf("enter the value of h\n");
scanf("%f",&h);

area(b,h);
return 0;
}
