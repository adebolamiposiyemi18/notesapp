#include <stdio.h>
#include <string.h>

struct Account {
    char bankName[20];
    char accountNumber[15];
    char accountName[30];
    char cardNumber[32];
    char pin[5];
    float balance;
};

int main()
{
    struct Account users[4] = {

        {"First Bank", "0123456789","Damilola Olatunde", "1234567890123456", "1234", 250000.00},
        {"UBA",        "1234567890", "Uche Okafor",      "2345678901234567", "2345", 180000.00},
        {"Zenith Bank","2345678901", "Hauwa Musa",        "3456789012345678", "3456", 320000.00},
        {"GTBank",     "3456789012", "Chimamanda Chukwuka", "4567890123456789", "4567", 150000.00}
    };

    int bankChoice;
    int customerIndex = -1;
    int choice;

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
    }

    /* CARD NUMBER */
    printf("\nEnter your card number: ");
    scanf("%16s", enteredCard);

    /* PIN */
    printf("Enter your PIN: ");
    scanf("%4s", enteredPin);

    /* FIND CUSTOMER */
    for (int i = 0; i < 4; i++)
    {
        if (strcmp(enteredCard, users[i].cardNumber) == 0)
        {
            customerIndex = i;
            break;
        }
    }

    /* CHECK CARD AND PIN */
    if (usersIndex == -1)
    {
        printf("\nInvalid card number.\n");
        return 0;
    }

    if (strcmp(enteredPin, users[usersIndex].pin) != 0)
    {
        printf("\nIncorrect PIN.\n");
        return 0;
    }


    if ((bankChoice == 1 && strcmp(user[usersIndex].bankName, "First Bank") != 0) ||
        (bankChoice == 2 && strcmp(user[usersIndex].bankName, "UBA") != 0) ||
        (bankChoice == 3 && strcmp(user[usersIndex].bankName, "Zenith Bank") != 0) ||
        (bankChoice == 4 && strcmp(user[usersIndex].bankName, "GTBank") != 0))
    {
        printf("\nThe card does not belong to the selected bank.\n");
        return 0;
    }


    printf("\n========================================\n");
    printf("       WELCOME TO ADE'S BANK\n");
    printf("========================================\n");

    printf("Login successful!\n");

    /* ATM MENU */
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
                       user[usersIndex].balance);
                break;

            case 2:
                printf("\nEnter amount to withdraw: NGN ");
                scanf("%f", &amount);

                if (amount <= 0)
                {
                    printf("Invalid amount.\n");
                }
                else if (amount > user[usersIndex].balance)
                {
                    printf("Insufficient funds.\n");
                }
                else
                {
                    user[usersIndex].balance -= amount;

                    printf("Withdrawal successful.\n");
                    printf("Remaining balance: NGN %.2f\n",
                           user[usersIndex].balance);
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
                    user[usersIndex].balance += amount;

                    printf("Deposit successful.\n");
                    printf("New balance: NGN %.2f\n",
                           user[usersIndex].balance);
                }
                break;

            case 4:
                printf("\nEnter recipient account number: ");
                scanf("%10s", transferAccount);

                printf("Enter amount to transfer: NGN ");
                scanf("%f", &amount);

                if (amount <= 0)
                {
                    printf("Invalid amount.\n");
                }
                else if (amount > customers[customerIndex].balance)
                {
                    printf("Insufficient funds.\n");
                }
                else
                {
                    int recipientIndex = -1;

                    for (int i = 0; i < 4; i++)
                    {
                        if (strcmp(transferAccount,
                                   customers[i].accountNumber) == 0)
                        {
                            recipientIndex = i;
                            break;
                        }
                    }

                    if (recipientIndex == -1)
                    {
                        printf("Recipient account not found.\n");
                    }
                    else if (recipientIndex == customerIndex)
                    {
                        printf("You cannot transfer money to your own account.\n");
                    }
                    else
                    {
                        customers[customerIndex].balance -= amount;
                        customers[recipientIndex].balance += amount;

                        printf("Transfer successful.\n");
                        printf("New balance: NGN %.2f\n",
                               user[usersIndex].balance);
                    }
                }
                break;

            case 5:
            {
                char oldPin[5];
                char newPin[5];

                printf("\nEnter your current PIN: ");
                scanf("%4s", oldPin);

                if (strcmp(oldPin, user[usersIndex].pin) != 0)
                {
                    printf("Incorrect current PIN.\n");
                }
                else
                {
                    printf("Enter your new PIN: ");
                    scanf("%4s", newPin);

                    strcpy(user[usersIndex].pin, newPin);

                    printf("PIN changed successfully.\n");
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
