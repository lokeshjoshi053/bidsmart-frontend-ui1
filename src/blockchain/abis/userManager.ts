export const USER_MANAGER_ABI = [
	{
		"inputs": [],
		"name": "acceptOwnership",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "_price",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "_bids",
				"type": "uint256"
			},
			{
				"internalType": "uint32",
				"name": "_packageExpirationDays",
				"type": "uint32"
			},
			{
				"internalType": "enum UserManagerErrors.UserType",
				"name": "_userType",
				"type": "uint8"
			}
		],
		"name": "addPackage",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "target",
				"type": "address"
			}
		],
		"name": "AddressEmptyCode",
		"type": "error"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "userPackageId",
				"type": "uint256"
			}
		],
		"name": "AdminApprovalRequired",
		"type": "error"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "_packageId",
				"type": "uint256"
			},
			{
				"internalType": "bool",
				"name": "_isPayingWithETH",
				"type": "bool"
			}
		],
		"name": "buyNewPackage",
		"outputs": [],
		"stateMutability": "payable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "_packageId",
				"type": "uint256"
			},
			{
				"internalType": "bool",
				"name": "_isActive",
				"type": "bool"
			}
		],
		"name": "changePackageStatus",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "_userPackageId",
				"type": "uint256"
			}
		],
		"name": "claimPerformanceRewards",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "claimReferralBonus",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "implementation",
				"type": "address"
			}
		],
		"name": "ERC1967InvalidImplementation",
		"type": "error"
	},
	{
		"inputs": [],
		"name": "ERC1967NonPayable",
		"type": "error"
	},
	{
		"inputs": [],
		"name": "ErrorInPayment",
		"type": "error"
	},
	{
		"inputs": [],
		"name": "FailedCall",
		"type": "error"
	},
	{
		"inputs": [],
		"name": "finalizeMigration",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "subPackageId",
				"type": "uint256"
			},
			{
				"internalType": "uint32[]",
				"name": "days_",
				"type": "uint32[]"
			},
			{
				"internalType": "uint256[]",
				"name": "bids",
				"type": "uint256[]"
			}
		],
		"name": "importBidsEachDay",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "packageId",
				"type": "uint256"
			},
			{
				"internalType": "enum UserManagerErrors.UserType",
				"name": "userType",
				"type": "uint8"
			},
			{
				"internalType": "uint256",
				"name": "price",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "bids",
				"type": "uint256"
			},
			{
				"internalType": "uint32",
				"name": "packageExpirationDays",
				"type": "uint32"
			},
			{
				"internalType": "bool",
				"name": "isActive",
				"type": "bool"
			}
		],
		"name": "importPackageDefinition",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "userPackageId",
				"type": "uint256"
			},
			{
				"internalType": "uint32[]",
				"name": "days_",
				"type": "uint32[]"
			},
			{
				"internalType": "bool[]",
				"name": "flags",
				"type": "bool[]"
			}
		],
		"name": "importPerformanceBonusEarned",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "userPackageId",
				"type": "uint256"
			},
			{
				"internalType": "uint32[]",
				"name": "days_",
				"type": "uint32[]"
			},
			{
				"internalType": "uint256[]",
				"name": "amounts",
				"type": "uint256[]"
			}
		],
		"name": "importRedeemableRewards",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "user",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "userPackageId",
				"type": "uint256"
			}
		],
		"name": "importReferralReceiver",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "userPackageId",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "packageId",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "subPackageId",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "packageAmount",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "remainingBids",
				"type": "uint256"
			},
			{
				"internalType": "uint32",
				"name": "purchasedTime",
				"type": "uint32"
			},
			{
				"internalType": "uint32",
				"name": "expirationTime",
				"type": "uint32"
			},
			{
				"internalType": "bool",
				"name": "expiredMarked",
				"type": "bool"
			}
		],
		"name": "importSubPackage",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "user",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "amount",
				"type": "uint256"
			}
		],
		"name": "importUserGlobalReferralRewards",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "user",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "userPackageId",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "currentTotalPackageValue",
				"type": "uint256"
			},
			{
				"internalType": "uint32",
				"name": "monthlyFeesTime",
				"type": "uint32"
			}
		],
		"name": "importUserPackage",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "user",
				"type": "address"
			},
			{
				"internalType": "uint32",
				"name": "registrationTime",
				"type": "uint32"
			},
			{
				"internalType": "uint256",
				"name": "currentPackageLevel",
				"type": "uint256"
			},
			{
				"internalType": "enum UserManagerErrors.UserType",
				"name": "userType",
				"type": "uint8"
			}
		],
		"name": "importUserRegistration",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "userPackageId",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "performanceBonus",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "referralRewards",
				"type": "uint256"
			}
		],
		"name": "importUserRewards",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"components": [
					{
						"internalType": "uint256",
						"name": "packageId",
						"type": "uint256"
					},
					{
						"internalType": "uint256[]",
						"name": "performanceBonusPackageIds",
						"type": "uint256[]"
					},
					{
						"internalType": "bool",
						"name": "isPayingWithReferralBonus",
						"type": "bool"
					},
					{
						"internalType": "bool",
						"name": "isPayingWithCrypto",
						"type": "bool"
					},
					{
						"internalType": "bool",
						"name": "isPayingWithETH",
						"type": "bool"
					}
				],
				"internalType": "struct UserManager.IncreaseLevelParams",
				"name": "_params",
				"type": "tuple"
			}
		],
		"name": "increaseLevel",
		"outputs": [],
		"stateMutability": "payable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "_initialOwner",
				"type": "address"
			},
			{
				"internalType": "address",
				"name": "_usdcToken",
				"type": "address"
			},
			{
				"internalType": "address",
				"name": "_referralManager",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "_feedingAndCare",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "_montlyFeesBuilder",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "_montlyFeesParticipant",
				"type": "uint256"
			},
			{
				"internalType": "uint256[2]",
				"name": "_participantPriceRange",
				"type": "uint256[2]"
			},
			{
				"internalType": "uint256[2]",
				"name": "_builderPriceRange",
				"type": "uint256[2]"
			},
			{
				"internalType": "uint256[5]",
				"name": "_splitPercentages",
				"type": "uint256[5]"
			}
		],
		"name": "initialize",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "remainingBids",
				"type": "uint256"
			}
		],
		"name": "InSufficientBids",
		"type": "error"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "userPackageId",
				"type": "uint256"
			}
		],
		"name": "InSufficientRewards",
		"type": "error"
	},
	{
		"inputs": [],
		"name": "InsufficientAmountsForMonthlyFees",
		"type": "error"
	},
	{
		"inputs": [],
		"name": "InsufficientBonus",
		"type": "error"
	},
	{
		"inputs": [],
		"name": "InvalidAddress",
		"type": "error"
	},
	{
		"inputs": [],
		"name": "InvalidInitialization",
		"type": "error"
	},
	{
		"inputs": [],
		"name": "InvalidPackageConfig",
		"type": "error"
	},
	{
		"inputs": [
			{
				"internalType": "enum UserManagerErrors.UserType",
				"name": "userType",
				"type": "uint8"
			}
		],
		"name": "InvalidPackageForUser",
		"type": "error"
	},
	{
		"inputs": [],
		"name": "InvalidPercentages",
		"type": "error"
	},
	{
		"inputs": [],
		"name": "InvalidSubPackageIndex",
		"type": "error"
	},
	{
		"inputs": [
			{
				"internalType": "bytes",
				"name": "",
				"type": "bytes"
			}
		],
		"name": "InvalidSwapPath",
		"type": "error"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "userPackageId",
				"type": "uint256"
			}
		],
		"name": "NEUserPackageId",
		"type": "error"
	},
	{
		"inputs": [],
		"name": "NotAllowedToBuyNewPackage",
		"type": "error"
	},
	{
		"inputs": [],
		"name": "NotEligibleToIncreaseLevel",
		"type": "error"
	},
	{
		"inputs": [],
		"name": "NotInitializing",
		"type": "error"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "owner",
				"type": "address"
			}
		],
		"name": "OwnableInvalidOwner",
		"type": "error"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "account",
				"type": "address"
			}
		],
		"name": "OwnableUnauthorizedAccount",
		"type": "error"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "userPackageId",
				"type": "uint256"
			}
		],
		"name": "PackageExpired",
		"type": "error"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "userPackageId",
				"type": "uint256"
			}
		],
		"name": "PackageForfeited",
		"type": "error"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "userPackageId",
				"type": "uint256"
			}
		],
		"name": "PackageInProbation",
		"type": "error"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "packageId",
				"type": "uint256"
			}
		],
		"name": "PackageNA",
		"type": "error"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "packageId",
				"type": "uint256"
			}
		],
		"name": "PackageNE",
		"type": "error"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "packageId",
				"type": "uint256"
			}
		],
		"name": "PackageNotAllowed",
		"type": "error"
	},
	{
		"inputs": [],
		"name": "PaymentMethodNotAllowed",
		"type": "error"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "_userPackageId",
				"type": "uint256"
			},
			{
				"internalType": "uint256[]",
				"name": "_userPackageIds",
				"type": "uint256[]"
			},
			{
				"internalType": "bool",
				"name": "_isPayingWithReferralBonus",
				"type": "bool"
			},
			{
				"internalType": "bool",
				"name": "_isPayingWithCrypto",
				"type": "bool"
			}
		],
		"name": "payMonthlyFees",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "PerformanceBonusLimit",
		"type": "error"
	},
	{
		"inputs": [],
		"name": "PreviousPackageNotForfeited",
		"type": "error"
	},
	{
		"inputs": [
			{
				"internalType": "enum UserManagerErrors.UserType",
				"name": "_userType",
				"type": "uint8"
			},
			{
				"internalType": "uint256",
				"name": "_packageId",
				"type": "uint256"
			},
			{
				"internalType": "bool",
				"name": "_isPayingWithETH",
				"type": "bool"
			},
			{
				"internalType": "bytes",
				"name": "_referralCode",
				"type": "bytes"
			}
		],
		"name": "purchasePackage",
		"outputs": [],
		"stateMutability": "payable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "_userPackageId",
				"type": "uint256"
			}
		],
		"name": "redeemPerformanceBonus",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "ReentrancyGuardReentrantCall",
		"type": "error"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "_userPackageId",
				"type": "uint256"
			},
			{
				"internalType": "uint256[]",
				"name": "_subPackagesIndex",
				"type": "uint256[]"
			}
		],
		"name": "removeExpiredSubpackages",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "renounceOwnership",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "token",
				"type": "address"
			}
		],
		"name": "SafeERC20FailedOperation",
		"type": "error"
	},
	{
		"inputs": [
			{
				"internalType": "uint32",
				"name": "deploymentTime",
				"type": "uint32"
			}
		],
		"name": "setDeploymentTime",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "bool",
				"name": "enabled",
				"type": "bool"
			}
		],
		"name": "setMigrationEnabled",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "_userPackageId",
				"type": "uint256"
			}
		],
		"name": "setReferralRecieverPackage",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "newOwner",
				"type": "address"
			}
		],
		"name": "transferOwnership",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "_user",
				"type": "address"
			},
			{
				"internalType": "bool",
				"name": "_status",
				"type": "bool"
			}
		],
		"name": "updateAdminWhitelist",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "_newAddress",
				"type": "address"
			},
			{
				"internalType": "bool",
				"name": "_authorized",
				"type": "bool"
			}
		],
		"name": "updateAuthorizedAddresses",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "_userPackageId",
				"type": "uint256"
			},
			{
				"internalType": "uint256[]",
				"name": "_subPackageIndexes",
				"type": "uint256[]"
			},
			{
				"internalType": "uint256",
				"name": "_bids",
				"type": "uint256"
			},
			{
				"internalType": "bool",
				"name": "_useDailyBids",
				"type": "bool"
			}
		],
		"name": "updateBids",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "_referralManager",
				"type": "address"
			},
			{
				"internalType": "address",
				"name": "_fundManager",
				"type": "address"
			},
			{
				"internalType": "address",
				"name": "_feedingAndCare",
				"type": "address"
			},
			{
				"internalType": "address",
				"name": "_maintenance",
				"type": "address"
			},
			{
				"internalType": "address",
				"name": "_master",
				"type": "address"
			}
		],
		"name": "updateConfigAddress",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "_newBuilderFee",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "_newParticipantFee",
				"type": "uint256"
			}
		],
		"name": "updateMonthlyFees",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256[5]",
				"name": "_newPercentages",
				"type": "uint256[5]"
			}
		],
		"name": "updatePercentages",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "_userAddress",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "_amount",
				"type": "uint256"
			}
		],
		"name": "updateReferralRewards",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "bytes",
				"name": "_swapPath",
				"type": "bytes"
			}
		],
		"name": "updateSwapPath",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"components": [
					{
						"internalType": "uint256",
						"name": "userPackageId",
						"type": "uint256"
					},
					{
						"internalType": "uint256",
						"name": "packageId",
						"type": "uint256"
					},
					{
						"internalType": "uint256[]",
						"name": "expiredSubPackageIndexes",
						"type": "uint256[]"
					},
					{
						"internalType": "uint256[]",
						"name": "performanceBonusPackageIds",
						"type": "uint256[]"
					},
					{
						"internalType": "bool",
						"name": "isPayingWithReferralBonus",
						"type": "bool"
					},
					{
						"internalType": "bool",
						"name": "isPayingWithCrypto",
						"type": "bool"
					},
					{
						"internalType": "bool",
						"name": "isPayingWithETH",
						"type": "bool"
					}
				],
				"internalType": "struct UserManager.UpgradeParams",
				"name": "_params",
				"type": "tuple"
			}
		],
		"name": "upgradePackage",
		"outputs": [],
		"stateMutability": "payable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "newImplementation",
				"type": "address"
			},
			{
				"internalType": "bytes",
				"name": "data",
				"type": "bytes"
			}
		],
		"name": "upgradeToAndCall",
		"outputs": [],
		"stateMutability": "payable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "_user",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "_amount",
				"type": "uint256"
			},
			{
				"internalType": "uint256[]",
				"name": "userPackageIds",
				"type": "uint256[]"
			},
			{
				"internalType": "bool",
				"name": "isReferralBonus",
				"type": "bool"
			}
		],
		"name": "useBonusesForRestockingFees",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "UUPSUnauthorizedCallContext",
		"type": "error"
	},
	{
		"inputs": [
			{
				"internalType": "bytes32",
				"name": "slot",
				"type": "bytes32"
			}
		],
		"name": "UUPSUnsupportedProxiableUUID",
		"type": "error"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "user",
				"type": "address"
			}
		],
		"name": "UnauthorizedUser",
		"type": "error"
	},
	{
		"inputs": [],
		"name": "UpgradationNotAllowed",
		"type": "error"
	},
	{
		"inputs": [],
		"name": "UserAlreadyRegistered",
		"type": "error"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "userPurchasedPackageId",
				"type": "uint256"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "userSubPackageIndex",
				"type": "uint256"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "bids",
				"type": "uint256"
			},
			{
				"indexed": false,
				"internalType": "uint32",
				"name": "currentDay",
				"type": "uint32"
			}
		],
		"name": "BidsUpdated",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "userPurchasedPackageId",
				"type": "uint256"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "redeemedAmount",
				"type": "uint256"
			},
			{
				"indexed": false,
				"internalType": "uint32",
				"name": "currentDay",
				"type": "uint32"
			}
		],
		"name": "BonusRedeemed",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": false,
				"internalType": "uint64",
				"name": "version",
				"type": "uint64"
			}
		],
		"name": "Initialized",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": false,
				"internalType": "bool",
				"name": "enabled",
				"type": "bool"
			}
		],
		"name": "MigrationEnabledUpdated",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "userPurchasedPackageId",
				"type": "uint256"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "feesAmount",
				"type": "uint256"
			},
			{
				"indexed": false,
				"internalType": "uint32",
				"name": "newMonthlyFeesTime",
				"type": "uint32"
			}
		],
		"name": "MonthlyFeesCharged",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "builderFee",
				"type": "uint256"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "participantFee",
				"type": "uint256"
			}
		],
		"name": "MonthlyFeesUpdated",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "address",
				"name": "previousOwner",
				"type": "address"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "newOwner",
				"type": "address"
			}
		],
		"name": "OwnershipTransferStarted",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "address",
				"name": "previousOwner",
				"type": "address"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "newOwner",
				"type": "address"
			}
		],
		"name": "OwnershipTransferred",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "packageId",
				"type": "uint256"
			}
		],
		"name": "PackageAdded",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "userPurchasedPackageId",
				"type": "uint256"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "subPackageId",
				"type": "uint256"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "subPackageIndex",
				"type": "uint256"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "packageId",
				"type": "uint256"
			}
		],
		"name": "PackagePurchased",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "packageId",
				"type": "uint256"
			}
		],
		"name": "PackageUpdated",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "userpackageId",
				"type": "uint256"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "userPurchasedSubPackageId",
				"type": "uint256"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "rewardAmount",
				"type": "uint256"
			},
			{
				"indexed": false,
				"internalType": "uint32",
				"name": "awardedDay",
				"type": "uint32"
			}
		],
		"name": "PerformanceBonusAwarded",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "userPurchasedPackageId",
				"type": "uint256"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "rewardAmount",
				"type": "uint256"
			}
		],
		"name": "PerformanceBonusUsed",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "userPurchasedPackageId",
				"type": "uint256"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "rewardAmount",
				"type": "uint256"
			}
		],
		"name": "PerformanceRewardsClaimed",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "userPurchasedPackageId",
				"type": "uint256"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "rewardAmount",
				"type": "uint256"
			},
			{
				"indexed": false,
				"internalType": "bool",
				"name": "inProbation",
				"type": "bool"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "tier",
				"type": "uint256"
			}
		],
		"name": "ReferralRewardsAwarded",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": false,
				"internalType": "address",
				"name": "userAddress",
				"type": "address"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "rewardAmount",
				"type": "uint256"
			}
		],
		"name": "ReferralRewardsClaimed",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "userPackageId",
				"type": "uint256"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "rewardAmount",
				"type": "uint256"
			}
		],
		"name": "ReferralRewardsForMonthlyFeesUsed",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": false,
				"internalType": "address",
				"name": "userAddress",
				"type": "address"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "amount",
				"type": "uint256"
			}
		],
		"name": "ReferralRewardsUsed",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "userPurchasedPackageId",
				"type": "uint256"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "subPackageId",
				"type": "uint256"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "subPackageIndex",
				"type": "uint256"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "packageId",
				"type": "uint256"
			}
		],
		"name": "SubPackageAdded",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "userPurchasedPackageId",
				"type": "uint256"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "subPackageIndex",
				"type": "uint256"
			}
		],
		"name": "SubPackageExpired",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "address",
				"name": "implementation",
				"type": "address"
			}
		],
		"name": "Upgraded",
		"type": "event"
	},
	{
		"stateMutability": "payable",
		"type": "receive"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "_address",
				"type": "address"
			}
		],
		"name": "getAuthorizedAddress",
		"outputs": [
			{
				"internalType": "bool",
				"name": "_authorized",
				"type": "bool"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "_userSubPackageId",
				"type": "uint256"
			},
			{
				"internalType": "uint32",
				"name": "day",
				"type": "uint32"
			}
		],
		"name": "getBidsForDay",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "_userPackageId",
				"type": "uint256"
			}
		],
		"name": "getClaimablePerformanceBonus",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "performanceBonus",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "getConfigAddress",
		"outputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			},
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			},
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			},
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			},
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "getContractDetails",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "_deployment",
				"type": "uint256"
			},
			{
				"internalType": "address",
				"name": "_usdc",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "_feedAndCareFees",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "_builderMonthlyFees",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "_participantMontlyFees",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "getCurrentDay",
		"outputs": [
			{
				"internalType": "uint32",
				"name": "day",
				"type": "uint32"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "_userPackageId",
				"type": "uint256"
			},
			{
				"internalType": "uint32",
				"name": "_day",
				"type": "uint32"
			}
		],
		"name": "getDailyPerformanceBonusDetails",
		"outputs": [
			{
				"internalType": "bool",
				"name": "earned",
				"type": "bool"
			},
			{
				"internalType": "uint256",
				"name": "bonusAmount",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "_userPackageId",
				"type": "uint256"
			}
		],
		"name": "getMonthlyFees",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "_feesAmount",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "_monthsPassed",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "_userPackageId",
				"type": "uint256"
			}
		],
		"name": "getOverdueDays",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "daysOverdue",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "packageId",
				"type": "uint256"
			}
		],
		"name": "getPackage",
		"outputs": [
			{
				"components": [
					{
						"internalType": "enum UserManagerErrors.UserType",
						"name": "userType",
						"type": "uint8"
					},
					{
						"internalType": "uint256",
						"name": "price",
						"type": "uint256"
					},
					{
						"internalType": "uint256",
						"name": "bids",
						"type": "uint256"
					},
					{
						"internalType": "uint256",
						"name": "bidsRequireForPB",
						"type": "uint256"
					},
					{
						"internalType": "uint256",
						"name": "pbAmount",
						"type": "uint256"
					},
					{
						"internalType": "uint32",
						"name": "packageExpirationDays",
						"type": "uint32"
					},
					{
						"internalType": "bool",
						"name": "isActive",
						"type": "bool"
					}
				],
				"internalType": "struct UserManager.Package",
				"name": "",
				"type": "tuple"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "_user",
				"type": "address"
			}
		],
		"name": "getReferralRecieverPackageAndReferralRewards",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "userPackageId",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "_amount",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "getSwapPath",
		"outputs": [
			{
				"internalType": "bytes",
				"name": "",
				"type": "bytes"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "getSwapRouter",
		"outputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"stateMutability": "pure",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "_userPackageId",
				"type": "uint256"
			}
		],
		"name": "getTotalRewards",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "referralRewards",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "performanceBonus",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "enum UserManagerErrors.UserType",
				"name": "_userType",
				"type": "uint8"
			}
		],
		"name": "getUserAllowedPackageRange",
		"outputs": [
			{
				"components": [
					{
						"internalType": "uint256",
						"name": "minPrice",
						"type": "uint256"
					},
					{
						"internalType": "uint256",
						"name": "maxPrice",
						"type": "uint256"
					}
				],
				"internalType": "struct UserManager.PriceRange",
				"name": "",
				"type": "tuple"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "_userPackageId",
				"type": "uint256"
			}
		],
		"name": "getUserPackageDetails",
		"outputs": [
			{
				"components": [
					{
						"internalType": "address",
						"name": "userAddress",
						"type": "address"
					},
					{
						"internalType": "uint256",
						"name": "userPackageId",
						"type": "uint256"
					},
					{
						"internalType": "uint256",
						"name": "currentTotalPackageValue",
						"type": "uint256"
					},
					{
						"internalType": "uint32",
						"name": "monthlyFeesTime",
						"type": "uint32"
					},
					{
						"components": [
							{
								"internalType": "uint256",
								"name": "packageId",
								"type": "uint256"
							},
							{
								"internalType": "uint256",
								"name": "subPackageId",
								"type": "uint256"
							},
							{
								"internalType": "uint256",
								"name": "packageAmount",
								"type": "uint256"
							},
							{
								"internalType": "uint256",
								"name": "remainingBids",
								"type": "uint256"
							},
							{
								"internalType": "uint32",
								"name": "purchasedTime",
								"type": "uint32"
							},
							{
								"internalType": "uint32",
								"name": "expirationTime",
								"type": "uint32"
							},
							{
								"internalType": "bool",
								"name": "expiredMarked",
								"type": "bool"
							}
						],
						"internalType": "struct UserManager.SubPackages[]",
						"name": "subPackages",
						"type": "tuple[]"
					}
				],
				"internalType": "struct UserManager.UserPurchasedPackage",
				"name": "",
				"type": "tuple"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "user",
				"type": "address"
			}
		],
		"name": "getUserPackageIds",
		"outputs": [
			{
				"internalType": "uint256[]",
				"name": "",
				"type": "uint256[]"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "_userPackageId",
				"type": "uint256"
			}
		],
		"name": "getUserPackageStatus",
		"outputs": [
			{
				"internalType": "bool",
				"name": "_probation",
				"type": "bool"
			},
			{
				"internalType": "bool",
				"name": "forfeited",
				"type": "bool"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "getUserPurchasedPackageCounter",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "_user",
				"type": "address"
			}
		],
		"name": "getUserRegistrationDetails",
		"outputs": [
			{
				"components": [
					{
						"internalType": "uint32",
						"name": "registrationTime",
						"type": "uint32"
					},
					{
						"internalType": "uint256",
						"name": "currentPackageLevel",
						"type": "uint256"
					},
					{
						"internalType": "enum UserManagerErrors.UserType",
						"name": "userType",
						"type": "uint8"
					}
				],
				"internalType": "struct UserManager.UserRegistration",
				"name": "",
				"type": "tuple"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "getWETH",
		"outputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"stateMutability": "pure",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "owner",
		"outputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "pendingOwner",
		"outputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "proxiableUUID",
		"outputs": [
			{
				"internalType": "bytes32",
				"name": "",
				"type": "bytes32"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "UPGRADE_INTERFACE_VERSION",
		"outputs": [
			{
				"internalType": "string",
				"name": "",
				"type": "string"
			}
		],
		"stateMutability": "view",
		"type": "function"
	}
]
