
#include <iostream>
#include <sstream>
#include <string>

int main() {
    std::string line;

    while (std::getline(std::cin, line)) {
        std::istringstream input(line);

        std::string command;
        input >> command;

        if (command == "hello") {
            std::cout
                << "Halo dari C++ Native Core Julia!"
                << std::endl;
        }
        else if (command == "version") {
            std::cout
                << "Julia Native Core 0.1.0"
                << std::endl;
        }            
        else if (command == "window.resize") {
            int width, height;

            if (input >> width >> height &&
                width > 0 && height > 0) {
                std::cout
                    << "Window size: "
                    << width << "x" << height
                    << std::endl;
            } else {
                std::cout
                    << "ERROR: Ukuran window tidak valid"
                    << std::endl;
            }
        }
        else if (command == "add") {
            double a, b;

            if (input >> a >> b) {
                std::cout << (a + b) << std::endl;
            } else {
                std::cout << "ERROR: Parameter tidak valid"
                          << std::endl;
            }
        }
        else if (command == "exit") {
            std::cout << "Native Core berhenti."
                      << std::endl;
            break;
        }
        else {
            std::cout << "ERROR: Perintah tidak dikenal"
                      << std::endl;
        }
    }

    return 0;
}
