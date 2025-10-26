import { expect } from "chai";
import { ethers } from "hardhat";

describe("HelloWorld", function () {
  it("Should return the initial greeting", async function () {
    const HelloWorld = await ethers.getContractFactory("HelloWorld");
    const helloWorld = await HelloWorld.deploy("Hello, VeChain!");
    await helloWorld.waitForDeployment();

    expect(await helloWorld.greet()).to.equal("Hello, VeChain!");
  });

  it("Should update the greeting", async function () {
    const HelloWorld = await ethers.getContractFactory("HelloWorld");
    const helloWorld = await HelloWorld.deploy("Hello, VeChain!");
    await helloWorld.waitForDeployment();

    await helloWorld.setGreeting("Hello, World!");
    expect(await helloWorld.greet()).to.equal("Hello, World!");
  });

  it("Should handle empty greeting", async function () {
    const HelloWorld = await ethers.getContractFactory("HelloWorld");
    const helloWorld = await HelloWorld.deploy("");
    await helloWorld.waitForDeployment();

    expect(await helloWorld.greet()).to.equal("");
  });
});
