class User < ApplicationRecord
  include Clearance::User
  has_many :passkeys, class_name: "Clearance::Passkey", dependent: :destroy
end
