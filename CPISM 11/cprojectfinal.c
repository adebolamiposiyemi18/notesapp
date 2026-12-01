#include <stdio.h>
#include <string.h>

struct Account {
    char bankName[20];
    char accountNumber[11];
    char accountName[50];
    char cardNumber[17];
    char pin[5];
    float balance;
};

int main()
{
    struct Account users[4] = {

        {"First Bank", "0123456789", "Damilola Olatunde",
         "1234567890123456", "1234", 850000.00},

        {"UBA", "1234567890", "Uche Okafor",
         "2345678901234567", "2345", 1800000.00},

        {"Zenith Bank", "2345678901", "Hauwa Musa",
         "3456789012345678", "3456", 3200000.00},

        {"GTBank", "3456789012", "Chimanda Chukwuka",
         "4567890123456789", "4567", 950000.00}
    };

    int bankChoice;
    int choice;
    int pinCorrect = 0;

    char enteredCard[17];
    char enteredPin[5];
    char transferAccount[11];
    float amount;



    printf("========================================\n");
    printf("        WELCOME TO ADE'S BANK\n");
    printf("========================================\n");

    printf("\nKindly select your bank:\n");
    printf("1. First Bank\n");
    printf("2. UBA\n");
    printf("3. Zenith Bank\n");
    printf("4. GTBank\n");

    printf("\nEnter your choice: ");
    scanf("%d", &bankChoice);

    if (bankChoice == 1)
    {
        printf("Welcome to First Bank, Damilola Olatunde!\n");
    }
    else if (bankChoice == 2)
    {
        printf("Welcome to UBA, Uche Okafor!\n");
    }
    else if(bankChoice == 3)
    {
        printf("Welcome to Zenith Bank, Hauwa Musa!\n");
    }
    else if(bankChoice == 4)
    {
        printf("Welcome to GTBank, Chimanda Chukwuka!\n");
    }
    else
    {
        printf("Invalid bank choice\n");
        return 0;
    }



    printf("Enter your card number: \n");
    scanf("%16s", enteredCard);

int i;

   for ( i = 0; i < 4; i++)
{
    if (strcmp(enteredCard, users[i].cardNumber) == 0)
    {
        printf("Card found!\n");
        printf("Proceed, %s!\n", users[i].accountName);
        break;
    }
}
for (int attempts = 1; attempts <= 3; attempts++)
{
    printf("Enter your PIN: ");
    scanf("%4s", enteredPin);

    if (strcmp(enteredPin, users[i].pin) == 0)
    {
        printf("Correct PIN.\n");
        pinCorrect = 1;
        break;
    }
    else
    {
        printf("Incorrect PIN.\n");

        if (attempts < 3)
        {
            printf("You have %d attempt(s) remaining.\n", 3 - attempts);
        }
    }
}

if (pinCorrect == 0)
{
    printf("Too many incorrect PIN attempts.\n");
    printf("Transaction cancelled.\n");
    return 0;
}





    printf("\n========================================\n");
    printf("      WELCOME TO ADE'S BANK\n");
    printf("      Welcome, %s!\n", users[i].accountName);
    printf("========================================\n");



    do
    {
        printf("\n========== ATM MENU ==========\n");
        printf("1. Check Balance\n");
        printf("2. Withdraw Cash\n");
        printf("3. Deposit Money\n");
        printf("4. Transfer Money\n");
        printf("5. Change PIN\n");
        printf("6. Exit\n");
        printf("===============================\n");

        printf("Enter your choice: ");
        scanf("%d", &choice);

        switch (choice)
        {
            case 1:

                printf("\nYour balance is: NGN %.2f\n",
                       users[i].balance);

                break;

            case 2:

                printf("\nEnter amount to withdraw: NGN ");
                scanf("%f", &amount);

                if (amount <= 0)
                {
                    printf("Invalid amount.\n");
                }
                else if (amount > users[i].balance)
                {
                    printf("Insufficient funds.\n");
                }
                else
                {
                    users[i].balance -= amount;

                    printf("Withdrawal successful.\n");
                    printf("Remaining balance: NGN %.2f\n",
                           users[i].balance);
                }

                break;

               case 3:

                printf("\nEnter amount to deposit: NGN ");
                scanf("%f", &amount);

                if (amount <= 0)
                {
                    printf("Invalid amount.\n");
                }
                else
                {
                    users[i].balance += amount;

                    printf("Deposit successful.\n");
                    printf("New balance: NGN %.2f\n",
                           users[i].balance);
                }

                break;

          case 4:
{
    int recipientFound = 0;

    printf("\nEnter recipient account number: ");
    scanf("%10s", transferAccount);

    printf("Enter amount to transfer: NGN ");
    scanf("%f", &amount);

    if (amount <= 0)
    {
        printf("Invalid amount.\n");
    }
    else if (amount > users[i].balance)
    {
        printf("Insufficient funds.\n");
    }
    else
    {
        for (int j = 0; j < 4; j++)
        {
            if (strcmp(transferAccount, users[j].accountNumber) == 0)
            {
                recipientFound = 1;

                if (j == i)
                {
                    printf("You cannot transfer money to your own account.\n");
                }
                else
                {
                    users[i].balance -= amount;
                    users[j].balance += amount;

                    printf("Transfer successful.\n");
                    printf("New balance: NGN %.2f\n",
                           users[i].balance);
                }

                break;
            }
        }

        if (recipientFound == 0)
        {
            printf("Recipient account not found.\n");
        }
    }

    break;
}

            case 5:
            {
                char oldPin[5];
                char newPin[5];

                printf("\nEnter your current PIN: ");
                scanf("%4s", oldPin);

                if (strcmp(oldPin, users[i].pin) == 0)
                {


                    printf("Enter your new PIN: ");
                    scanf("%4s", newPin);

                    strcpy(users[i].pin, newPin);

                    printf("PIN changed successfully.\n");
                }
                else
                {
                    printf("Incorrect current PIN.\n");

                }

                break;
            }

            case 6:

                printf("\nThank you for using Ade's Bank.\n");

                break;

            default:

                printf("\nInvalid choice. Please try again.\n");
        }

    } while (choice != 6);

    return 0;
}




